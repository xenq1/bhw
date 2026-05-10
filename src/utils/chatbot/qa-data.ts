// Local Q&A data for the Health Services Chatbot
// No API calls needed - all responses are predefined

export interface QAItem {
  id: string;
  question: string;
  answer: string;
  category: 'child-health' | 'maternal-health' | 'general' | 'services' | 'immunization' | 'nutrition';
  suggestedFollowUps?: string[];
}

export const QA_DATABASE: QAItem[] = [
  // Child Health
  {
    id: 'ch-1',
    category: 'child-health',
    question: 'What are the signs of a healthy child?',
    answer: 'A healthy child typically has: regular weight gain, good appetite, active and playful behavior, bright eyes, clear skin, and no signs of illness. Regular health checkups ensure your child is growing properly. Visit your barangay health worker monthly for growth monitoring.',
    suggestedFollowUps: ['When should I visit the health center?', 'What is nutritional status?']
  },
  {
    id: 'ch-2',
    category: 'child-health',
    question: 'When should I bring my child for checkup?',
    answer: 'Children should be brought for regular checkups: at birth, 1 month, 2 months, 3 months, 6 months, 9 months, 12 months, and then every 3 months until age 5. Monthly growth monitoring is especially important in the first 2 years to detect any nutritional issues early.',
    suggestedFollowUps: ['What vaccines does my child need?', 'What should I expect at a checkup?']
  },
  {
    id: 'ch-3',
    category: 'child-health',
    question: 'My child has diarrhea, what should I do?',
    answer: 'For diarrhea in children: 1) Give plenty of fluids (breastmilk, clean water, or ORS - oral rehydration solution), 2) Continue feeding normal food, 3) Keep the child clean, 4) Seek medical help if diarrhea lasts more than 2 weeks or if the child shows signs of severe dehydration (sunken eyes, weakness, no urine). Visit your barangay health worker immediately if symptoms worsen.',
    suggestedFollowUps: ['How do I know if my child is dehydrated?', 'What foods are safe during diarrhea?']
  },
  {
    id: 'ch-4',
    category: 'child-health',
    question: 'What is exclusive breastfeeding?',
    answer: 'Exclusive breastfeeding means giving only breastmilk to your baby with no other food or liquids (except medicines if prescribed) for the first 6 months of life. This provides complete nutrition and antibodies that protect the baby from infections. After 6 months, introduce complementary foods while continuing breastfeeding.',
    suggestedFollowUps: ['When should I introduce solid foods?', 'What are good first foods for babies?']
  },

  // Maternal Health
  {
    id: 'mh-1',
    category: 'maternal-health',
    question: 'What is prenatal care?',
    answer: 'Prenatal care includes regular checkups during pregnancy to monitor the health of the mother and baby. It includes: blood pressure checks, weight monitoring, urine tests, blood tests, ultrasound scans, and counseling. Pregnant mothers should have at least 4 checkups: one in first trimester, one in second trimester, and two in the third trimester. Early and regular prenatal care helps detect and prevent complications.',
    suggestedFollowUps: ['How many times should I visit during pregnancy?', 'What vaccines do pregnant mothers need?']
  },
  {
    id: 'mh-2',
    category: 'maternal-health',
    question: 'What are signs of pregnancy complications?',
    answer: 'Seek immediate help if you experience: severe abdominal pain, bleeding or spotting, severe headaches, blurred vision, swelling of face and hands, persistent vomiting, difficulty breathing, or loss of consciousness. These could indicate serious complications like preeclampsia, placenta problems, or miscarriage. Contact your health center or barangay health worker immediately.',
    suggestedFollowUps: ['What is preeclampsia?', 'When should I go to the hospital?']
  },
  {
    id: 'mh-3',
    category: 'maternal-health',
    question: 'What should I eat during pregnancy?',
    answer: 'During pregnancy, eat a balanced diet including: proteins (fish, chicken, eggs, beans), iron-rich foods (leafy greens, meat), calcium (milk, cheese, fish), and vitamin C (fruits, vegetables). Avoid: raw or undercooked meat, unpasteurized dairy, excess caffeine, and alcohol. Take iron and folic acid supplements as prescribed. Eat nutritious food to support your baby\'s development and maintain your strength.',
    suggestedFollowUps: ['Why is iron important in pregnancy?', 'What supplements should I take?']
  },
  {
    id: 'mh-4',
    category: 'maternal-health',
    question: 'How do I care for myself after delivery?',
    answer: 'Postpartum care includes: rest and avoid heavy work for 2 weeks, keep the delivery area clean and dry, eat nutritious food to restore energy, continue breastfeeding, perform postpartum exercises as advised, and get help from family for household tasks. Have a checkup 2 weeks after delivery and again at 6 weeks. Contact your health worker if you have excessive bleeding, fever, or severe pain.',
    suggestedFollowUps: ['How do I know if I have postpartum depression?', 'When can I resume normal activities?']
  },

  // Immunization
  {
    id: 'imm-1',
    category: 'immunization',
    question: 'What is the vaccination schedule for babies?',
    answer: 'Birth: BCG, Hepatitis B. 1.5 months: DPT-HiB-HepB, OPV, PCV. 2.5 months: DPT-HiB-HepB, OPV, PCV. 3.5 months: DPT-HiB-HepB, OPV, PCV, IPV. 6 months: OPV, IPV, Rotavirus. 9 months: MMR, Varicella. 12 months: MMR, Varicella. 15-18 months: DPT booster, OPV, IPV. Complete this schedule for full protection.',
    suggestedFollowUps: ['What do these vaccines protect against?', 'Are vaccines safe?']
  },
  {
    id: 'imm-2',
    category: 'immunization',
    question: 'Are vaccines safe for my child?',
    answer: 'Yes, vaccines are safe and effective. They have been tested extensively before approval. Minor side effects like mild fever or soreness at injection site are normal and temporary. Serious side effects are extremely rare. Vaccines protect children from deadly diseases like measles, polio, and diphtheria. The risk of vaccine side effects is much lower than the risk of the diseases they prevent. Visit your barangay health worker if you have concerns.',
    suggestedFollowUps: ['What are vaccine side effects?', 'What should I do after vaccination?']
  },
  {
    id: 'imm-3',
    category: 'immunization',
    question: 'What if my child missed a vaccine?',
    answer: 'If your child missed a vaccine, do not worry. Visit your barangay health worker as soon as possible for catch-up vaccination. There is no need to restart the entire series - just continue from where you left off. It\'s never too late to get vaccinated. Regular monitoring ensures your child receives complete protection against preventable diseases.',
    suggestedFollowUps: ['What if my child is sick when vaccination is due?', 'How do I track vaccination records?']
  },

  // Nutrition
  {
    id: 'nut-1',
    category: 'nutrition',
    question: 'What is malnutrition?',
    answer: 'Malnutrition means the child is not getting enough nutrients for healthy growth. Signs include: slow weight gain, stunting (too short for age), wasting (too thin), delayed development, and frequent infections. It can be caused by poor diet, infections, or inadequate food. Early detection through regular weighing and height measurement is important. Contact your barangay health worker if your child shows signs of malnutrition.',
    suggestedFollowUps: ['How do I know if my child is malnourished?', 'What foods help prevent malnutrition?']
  },
  {
    id: 'nut-2',
    category: 'nutrition',
    question: 'What are good first foods for babies?',
    answer: 'At 6 months, introduce soft foods like: mashed banana, rice cereal, boiled and mashed vegetables (carrots, squash), and iron-fortified porridge. Start with one food at a time and watch for allergies. Gradually increase variety. Continue breastfeeding while introducing solid foods. By 8-10 months, baby can eat small pieces of family foods. Always ensure foods are clean, soft, and age-appropriate.',
    suggestedFollowUps: ['When can baby eat solid foods?', 'What foods should I avoid?']
  },
  {
    id: 'nut-3',
    category: 'nutrition',
    question: 'What are micronutrients and why are they important?',
    answer: 'Micronutrients are vitamins and minerals needed in small amounts for growth and disease prevention. Key ones include: Iron (prevents anemia), Vitamin A (eyesight and immunity), Vitamin D (strong bones), Calcium (teeth and bones), and Iodine (brain development). They are found in eggs, fish, fruits, vegetables, and milk. Children may need supplements if diet is lacking. Ask your health worker for guidance.',
    suggestedFollowUps: ['Does my child need supplements?', 'What is anemia?']
  },

  // General Health Services
  {
    id: 'gen-1',
    category: 'general',
    question: 'When should I call the health worker?',
    answer: 'Call immediately if you notice: very high fever (above 39°C), difficulty breathing, severe vomiting or diarrhea, unconsciousness, severe bleeding, signs of dehydration, chest pain, or sudden rash. Also call for routine concerns like persistent cough, ear pain, or rash that lasts more than 3 days. Your barangay health worker is available for preventive care and health emergencies.',
    suggestedFollowUps: ['What are signs of dehydration?', 'How do I contact the health worker?']
  },
  {
    id: 'gen-2',
    category: 'general',
    question: 'What is growth monitoring?',
    answer: 'Growth monitoring tracks your child\'s weight and height over time to ensure healthy development. It\'s done monthly for children under 5 years. Results are plotted on a growth chart to detect malnutrition early. If a child\'s growth slows, the health worker provides advice on nutrition and health. Regular monitoring helps catch problems before they become serious.',
    suggestedFollowUps: ['How often should my child be weighed?', 'What is a growth chart?']
  },
  {
    id: 'gen-3',
    category: 'general',
    question: 'What health services does the barangay provide?',
    answer: 'Barangay health services include: prenatal care, delivery assistance, immunizations, health checkups, growth monitoring, family planning, nutrition counseling, treatment of common illnesses, and health education. Many services are free or low-cost for poor families. Visit your barangay health center to learn more about available services and programs.',
    suggestedFollowUps: ['How much do services cost?', 'Where is the health center?']
  },

  // Services
  {
    id: 'srv-1',
    category: 'services',
    question: 'What is family planning?',
    answer: 'Family planning helps families decide when and how many children to have. Methods include: barrier methods (condoms), hormonal methods (pills, injections), intrauterine devices (IUD), and permanent methods (tubal ligation, vasectomy). Your barangay health worker can discuss options and help you choose what\'s best for your situation. All methods aim to improve health and family well-being.',
    suggestedFollowUps: ['What are the different family planning methods?', 'Is family planning safe?']
  },
  {
    id: 'srv-2',
    category: 'services',
    question: 'What health programs are available in our barangay?',
    answer: 'Barangay health programs typically include: maternal and child health, immunization programs, nutrition programs, health education, disease prevention (TB, hypertension, diabetes screening), and community health activities. Some barangays have special programs for senior citizens, PWD (persons with disability), or specific health concerns. Ask your barangay health worker about programs in your area.',
    suggestedFollowUps: ['How do I enroll in health programs?', 'What is the TB screening program?']
  },
];

// Function to search Q&A by question or keyword
export const searchQA = (query: string): QAItem[] => {
  const lowerQuery = query.toLowerCase();
  return QA_DATABASE.filter(
    item =>
      item.question.toLowerCase().includes(lowerQuery) ||
      item.answer.toLowerCase().includes(lowerQuery) ||
      item.category.toLowerCase().includes(lowerQuery)
  );
};

// Get all unique categories
export const getCategories = () => {
  return Array.from(new Set(QA_DATABASE.map(item => item.category)));
};

// Get items by category
export const getQAByCategory = (category: string): QAItem[] => {
  return QA_DATABASE.filter(item => item.category === category);
};

// Get suggested questions for initial display
export const getSuggestedQuestions = (): QAItem[] => {
  return QA_DATABASE.slice(0, 4); // First 4 questions
};
