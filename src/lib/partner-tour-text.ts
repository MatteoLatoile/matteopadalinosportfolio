export type TourView = "overview" | "partners" | "pipeline" | "wallet" | "kit";
type Step = { title: string; body: string; tip: string; icon: string };
type Copy = {
  guide: string; intro: string; previous: string; next: string; skip: string; finish: string;
  progress: string; adminAction: string; partnerAction: string; activeAction: string;
  admin: readonly Step[]; partner: readonly Step[];
};
export const partnerTourText = {
  fr: {
    guide: "Guide de démarrage", intro: "Bienvenue dans votre espace commercial", previous: "Précédent", next: "Suivant", skip: "Passer le guide", finish: "Terminer",
    progress: "Étape", adminAction: "Gérer mes partenaires", partnerAction: "Ouvrir mon espace", activeAction: "Ouvrir mon kit commercial",
    admin: [
      {icon:"◫",title:"Votre activité, en un coup d’œil",body:"La vue d’ensemble rassemble les candidatures, les partenaires actifs, les projets signés et les commissions à verser.",tip:"Le bouton Actualiser charge les dernières données. Les montants sont affichés séparément par devise."},
      {icon:"◎",title:"Validez vos partenaires",body:"Dans Partenaires, examinez chaque candidature. Activez les profils retenus pour leur permettre d’accéder à leur lien commercial et à leur kit.",tip:"Tant qu’un partenaire n’est pas actif, il ne peut pas utiliser son lien commercial."},
      {icon:"≡",title:"Suivez chaque opportunité",body:"Dans Pipeline, retrouvez les demandes associées aux liens partenaires ou ajoutez un prospect manuellement. Faites évoluer son statut : à vérifier, qualifié, devis envoyé, signé ou non retenu.",tip:"Un clic sur WhatsApp correspond à une demande à vérifier, pas à un client déjà acquis."},
      {icon:"◈",title:"Gérez les commissions",body:"Après avoir signé un projet, enregistrez chaque montant net réellement encaissé dans Finances. La commission de 15 % est calculée automatiquement.",tip:"Marquez une commission comme versée uniquement après avoir effectué son paiement réel."},
      {icon:"↗",title:"Vous êtes prêt à démarrer",body:"Commencez par accepter votre premier partenaire, puis suivez les prospects et les encaissements au fil de votre activité.",tip:"Vous pouvez rouvrir ce guide à tout moment depuis le tableau de bord."},
    ],
    partner: [
      {icon:"◫",title:"Bienvenue dans le programme",body:"Vous accompagnez les entreprises qui ont besoin de solutions digitales. Mattéo réalise le cadrage, le devis et la livraison. Vous pouvez percevoir 15 % des encaissements nets éligibles de vos clients.",tip:"L’inscription seule, un clic ou un devis ne donnent pas droit à une commission."},
      {icon:"◎",title:"Complétez votre candidature",body:"Décrivez votre activité, votre réseau et votre méthode de prospection. L’administration examine votre demande avant de vous donner accès aux outils commerciaux.",tip:"Vous pouvez revenir consulter votre statut dans la vue d’ensemble à tout moment."},
      {icon:"↗",title:"Partagez votre lien personnel",body:"Une fois votre candidature validée, retrouvez votre lien et le kit commercial. Utilisez-les pour présenter les services aux entreprises que vous accompagnez.",tip:"Adaptez les messages à chaque client et obtenez son accord avant de transmettre ses coordonnées."},
      {icon:"≡",title:"Suivez vos prospects",body:"Dans Pipeline, consultez les demandes attribuées à votre lien et leur progression : qualification, devis envoyé, projet signé ou non retenu.",tip:"L’administration vérifie les demandes et met à jour leur statut."},
      {icon:"◈",title:"Retrouvez vos commissions",body:"Dans Finances, retrouvez vos commissions à recevoir et celles déjà versées. Les 15 % sont calculés sur les encaissements nets éligibles, après validation.",tip:"Les paiements sont effectués manuellement. Vous pouvez rouvrir ce guide quand vous le souhaitez."},
    ],
  },
  en: {
    guide:"Getting started",intro:"Welcome to your sales workspace",previous:"Back",next:"Next",skip:"Skip guide",finish:"Finish",progress:"Step",adminAction:"Manage partners",partnerAction:"Open my workspace",activeAction:"Open my sales kit",
    admin:[
      {icon:"◫",title:"Your activity at a glance",body:"The overview brings together applications, active partners, signed projects and commissions due.",tip:"Refresh loads the latest data. Amounts are shown separately by currency."},
      {icon:"◎",title:"Approve your partners",body:"Review applications in Partners. Activate selected profiles to give them access to their sales link and kit.",tip:"A partner cannot use their sales link until their application is active."},
      {icon:"≡",title:"Track each opportunity",body:"Find requests attributed to partner links or add a prospect manually in Pipeline. Update their status as the deal progresses.",tip:"A WhatsApp click is a request to verify, not a confirmed customer."},
      {icon:"◈",title:"Manage commissions",body:"Once a project is signed, record each eligible net payment actually received in Finances. The 15% commission is calculated automatically.",tip:"Mark a commission paid only after the actual payment has been made."},
      {icon:"↗",title:"Ready to get started",body:"Approve your first partner, then track prospects and incoming payments as your activity grows.",tip:"You can reopen this guide anytime from your dashboard."},
    ],
    partner:[
      {icon:"◫",title:"Welcome to the programme",body:"Help businesses find the digital services they need. Mattéo handles discovery, quotes and delivery. Earn 15% of eligible net client payments received.",tip:"Registration, a click or a quote alone earns no commission."},
      {icon:"◎",title:"Complete your application",body:"Describe your activity, network and sales approach. The administrator reviews your request before enabling your sales tools.",tip:"Check your application status in the overview anytime."},
      {icon:"↗",title:"Share your personal link",body:"Once approved, access your sales link and kit. Use them to introduce the services to businesses you help.",tip:"Tailor messages to each prospect and obtain consent before sharing contact details."},
      {icon:"≡",title:"Track your prospects",body:"In Pipeline, follow attributed requests and their progress through qualification, proposals and signed projects.",tip:"The administrator verifies requests and updates their status."},
      {icon:"◈",title:"View your commissions",body:"In Finances, see commissions due and paid. The 15% is calculated on eligible net payments received after verification.",tip:"Payments are manual. Reopen this guide anytime from your workspace."},
    ],
  },
  ar: {
    guide:"دليل البدء",intro:"مرحبًا بك في مساحة الشراكة",previous:"السابق",next:"التالي",skip:"تخطي الدليل",finish:"إنهاء",progress:"الخطوة",adminAction:"إدارة الشركاء",partnerAction:"فتح مساحتي",activeAction:"فتح أدوات التسويق",
    admin:[
      {icon:"◫",title:"نشاطك في لمحة",body:"تجمع النظرة العامة الطلبات والشركاء النشطين والمشاريع الموقعة والعمولات المستحقة.",tip:"يُحمّل زر التحديث أحدث البيانات، وتُعرض المبالغ منفصلة بحسب العملة."},
      {icon:"◎",title:"اعتماد الشركاء",body:"راجع طلبات الشراكة في قسم الشركاء. فعّل الحسابات المقبولة لتمكينها من استعمال الرابط وأدوات التسويق.",tip:"لا يستطيع الشريك استخدام رابطه قبل تفعيل حسابه."},
      {icon:"≡",title:"متابعة الفرص التجارية",body:"تابع الطلبات المرتبطة بروابط الشركاء أو أضف عميلًا يدويًا في قسم المتابعة. حدّث الحالة مع تقدم المشروع.",tip:"النقر على واتساب طلب يحتاج إلى التحقق وليس عميلًا مؤكدًا."},
      {icon:"◈",title:"إدارة العمولات",body:"بعد توقيع المشروع، سجّل كل مبلغ صافٍ مؤهل تم استلامه فعليًا في قسم المالية. تُحسب عمولة ١٥٪ تلقائيًا.",tip:"لا تُسجّل العمولة كمدفوعة إلا بعد دفعها فعليًا."},
      {icon:"↗",title:"أنت جاهز للبدء",body:"ابدأ بقبول أول شريك ثم تابع العملاء والمبالغ المقبوضة مع نمو نشاطك.",tip:"يمكنك فتح هذا الدليل مجددًا من لوحة التحكم."},
    ],
    partner:[
      {icon:"◫",title:"مرحبًا بك في البرنامج",body:"ساعد الشركات في العثور على الحلول الرقمية التي تحتاجها. يتولى ماتيو دراسة المشروع والعرض والتنفيذ. يمكنك الحصول على ١٥٪ من صافي المبالغ المؤهلة المقبوضة.",tip:"التسجيل أو النقر أو عرض السعر وحده لا يمنح أي عمولة."},
      {icon:"◎",title:"أكمل طلب الشراكة",body:"عرّف بنشاطك وشبكتك وطريقتك في الوصول إلى العملاء. تراجع الإدارة طلبك قبل إتاحة أدوات التسويق.",tip:"يمكنك متابعة حالة طلبك في النظرة العامة في أي وقت."},
      {icon:"↗",title:"شارك رابطك الشخصي",body:"بعد قبول الطلب سيتاح رابطك الشخصي وأدوات التسويق. استخدمهما للتعريف بالخدمات للشركات التي تساعدها.",tip:"خصص الرسائل لكل عميل واحصل على موافقته قبل مشاركة بيانات الاتصال."},
      {icon:"≡",title:"تابع العملاء المحتملين",body:"تابع الطلبات المنسوبة إلى رابطك ومراحل تأهيل العملاء وإرسال العروض وتوقيع المشاريع.",tip:"تتحقق الإدارة من الطلبات وتحدّث حالتها."},
      {icon:"◈",title:"اطّلع على عمولاتك",body:"يعرض قسم المالية العمولات المستحقة والمدفوعة. تُحسب نسبة ١٥٪ من صافي المبالغ المؤهلة بعد التحقق.",tip:"تُنفذ المدفوعات يدويًا، ويمكنك الرجوع إلى الدليل في أي وقت."},
    ],
  },
} satisfies Record<"fr"|"en"|"ar", Copy>;
