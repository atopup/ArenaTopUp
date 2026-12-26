const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue, Timestamp } = require("firebase-admin/firestore");

initializeApp();
const db = getFirestore();
const ADMIN_EMAIL = "sudanstore09@gmail.com";
const PAYMENTS = ["بنكك", "ماي كاشي", "برافو", "فوري", "أوكاش"];

exports.createOrder = onCall(
  { region: "us-central1", maxInstances: 10 },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "يجب تسجيل الدخول أولاً.");
    }

    const uid = request.auth.uid;
    const email = String(request.auth.token.email || "").toLowerCase();
    const data = request.data || {};
    const allowedKeys = ["items", "playerID", "payment", "notes", "currency"];
    if (Object.keys(data).some((key) => !allowedKeys.includes(key))) {
      throw new HttpsError("invalid-argument", "بيانات الطلب غير صالحة.");
    }

    const playerID = typeof data.playerID === "string" ? data.playerID.trim() : "";
    const payment = data.payment;
    const notes = typeof data.notes === "string" ? data.notes.trim() : "";
    const currency = data.currency;
    const items = data.items;

    if (!playerID || playerID.length > 80) {
      throw new HttpsError("invalid-argument", "أدخل Player ID صحيحاً.");
    }
    if (!PAYMENTS.includes(payment)) {
      throw new HttpsError("invalid-argument", "طريقة الدفع غير مدعومة.");
    }
    if (notes.length > 300) {
      throw new HttpsError("invalid-argument", "الملاحظات طويلة جداً.");
    }
    if (!["SDG", "EGP"].includes(currency)) {
      throw new HttpsError("invalid-argument", "العملة غير مدعومة.");
    }
    if (!Array.isArray(items) || items.length < 1 || items.length > 20) {
      throw new HttpsError("invalid-argument", "عدد الباقات غير صالح.");
    }

    const normalized = items.map((item) => {
      if (!item || typeof item.productId !== "string" ||
          !/^[A-Za-z0-9_-]{1,150}$/.test(item.productId)) {
        throw new HttpsError("invalid-argument", "معرّف الباقة غير صالح.");
      }
      return item.productId;
    });

    const orderRef = db.collection("orders").doc();
    const orderNumber = "AT-" + orderRef.id.slice(-8).toUpperCase();

    const result = await db.runTransaction(async (tx) => {
      const rateRef = db.collection("orderRateLimits").doc(uid);
      const rateSnap = await tx.get(rateRef);
      const nowMs = Date.now();
      const previous = rateSnap.exists ? rateSnap.data() : {};
      const lastOrderMs = previous.lastOrderAt && typeof previous.lastOrderAt.toMillis === "function"
        ? previous.lastOrderAt.toMillis()
        : 0;
      const windowStartMs = previous.windowStart && typeof previous.windowStart.toMillis === "function"
        ? previous.windowStart.toMillis()
        : 0;
      const withinWindow = windowStartMs > 0 && nowMs - windowStartMs < 60 * 60 * 1000;
      const count = withinWindow ? Number(previous.count || 0) : 0;

      if (lastOrderMs && nowMs - lastOrderMs < 5000) {
        throw new HttpsError("resource-exhausted", "انتظر قليلاً قبل إرسال طلب آخر.");
      }
      if (count >= 10) {
        throw new HttpsError("resource-exhausted", "وصلت إلى الحد المؤقت للطلبات. حاول بعد ساعة.");
      }

      const productRefs = normalized.map((id) => db.collection("products").doc(id));
      const productSnaps = await Promise.all(productRefs.map((ref) => tx.get(ref)));
      let total = 0;
      const pricedItems = [];

      for (let i = 0; i < productSnaps.length; i++) {
        const snap = productSnaps[i];
        if (!snap.exists) {
          throw new HttpsError("not-found", "إحدى الباقات لم تعد موجودة.");
        }
        const product = snap.data();
        if (product.active !== true) {
          throw new HttpsError("failed-precondition", "إحدى الباقات غير متاحة حالياً.");
        }
        const price = currency === "SDG" ? product.sdg : product.egp;
        if (typeof price !== "number" || !Number.isSafeInteger(price) || price <= 0) {
          throw new HttpsError("failed-precondition", "سعر إحدى الباقات غير صالح.");
        }
        total += price;
        if (!Number.isSafeInteger(total) || total > 1000000000) {
          throw new HttpsError("invalid-argument", "إجمالي الطلب يتجاوز الحد المسموح.");
        }
        pricedItems.push({
          productId: snap.id,
          name: String(product.name || "").slice(0, 120),
          sdg: product.sdg,
          egp: product.egp
        });
      }

      tx.set(rateRef, {
        lastOrderAt: FieldValue.serverTimestamp(),
        windowStart: withinWindow ? previous.windowStart : Timestamp.fromMillis(nowMs),
        count: count + 1
      }, { merge: true });

      tx.create(orderRef, {
        orderNumber,
        userId: uid,
        customerEmail: email,
        items: pricedItems,
        playerID,
        payment,
        notes,
        currency,
        total,
        status: "new",
        createdAt: FieldValue.serverTimestamp()
      });

      return { orderId: orderRef.id, orderNumber, total, currency, items: pricedItems };
    });

    return result;
  }
);
