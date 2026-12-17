// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Shown in the intro "Make a wish, [name]!"
  senderName?: string;    // Signature at the bottom of the letter (e.g., "Aya ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main birthday card image
  message: string;        // The birthday message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #38bdf8)
}

// ============================================================
// CUSTOMER DATA
// ============================================================
const giftData: Record<string, GiftData> = {

  // ----------------------------------------------------------
  // CUSTOMER: Aya
  // Link: yourdomain.com/gift/aya
  // ----------------------------------------------------------
  aya: {
    name: "Habiby",                                     // اسم مستلم الهدية
    senderName: "your love",                                   // التوقيع في آخر الرسالة (اختياري)
    envelopeImage: "/images/envelope-aya.png",           // صورة الظرف
    birthdayImage: "/images/birthday-aya.png",           // صورة الهدية النهائية
    accentColor: "#38bdf8",                              // اللون الأزرق الفاتح المتوافق مع التصميم الجديد
    musicUrl: "",                                        // رابط الموسيقى هنا
    message: `حبيبي كل سنه وانت طيب كل سنه وانت معايا ي احلي حاجه فحياتي كل كلمه ف الاغنيه حقيقي أنا دنيتي مبقتش حلوه غير بيك انت عوضتني عن كل حاجه وحشه شوفتها فحياتي بحمد ربنا ان أنا عرفتك وحبيتك وجودك جمبي مهون عليا كل حاجه فحياتي انت حبيبي وصاحبي وأقرب حد ليا واحلي حاجه حصلتلي فحياتي شكرا انك كنت جمبي ف اوقات كتير وحشه حتي لو مكنتش تعرف عنها شكرا ان أنا لما بحتاجلك بجد بلاقيك وعارفه ان يوم ما أقع مفيش حد غيرك هيبقي جمبي شكرا علي وجودك اللي مخلي كل حاجه كويسه مهما اقول مش هعرف أوفي ليك اي حاجه عملتها عشاني وقد ايه بتستحملني ومش بتتخلي عني انت سندي وكل حاجه حلوه فحياتي ونور عيوني يبختي بيك ويبخت اي حد انت فحياته ي احن واحد فالدنيا كبرت ٣ سنين واحنا مع بعض ويارب العمر كله سوا ونفضل نحب بعض بنفس الحب واكتر ويارب تبقي اشطر وانجح واحد ف الدنيا وانا جمبك ودايما سند ليك ويارب اشوفك مبسوط ومرتاح يحبيبي بحبك اوي اوي وربنا يخليك ليا يكل حياتي 😭😭♥️♥️♥️♥️`,
  },

};

export default giftData;