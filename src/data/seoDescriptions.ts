// Keyword-optimised meta descriptions for all treatment and condition pages.
// Each entry is a standalone 148–158 char SERP snippet that includes the
// treatment/condition name, a primary keyword signal, and the clinic location.
// Fallback in the page template handles any slug not listed here.

export const treatmentSeoDescriptions: Record<string, string> = {
  'abhyangam-swedam':
    'Abhyangam full-body oil massage with Swedam herbal steam — classical Kerala rejuvenation at Vaidya Vrindavanam, Haripad, Alappuzha. Book via WhatsApp.',
  'agnikarmam':
    'Agnikarmam thermal cauterisation for chronic joint pain, spondylosis & heel spur. Authentic Ayurvedic procedure at Vaidya Vrindavanam, Haripad, Kerala.',
  'choorna-pinda-swedam':
    'Choorna Pinda Swedam herbal powder bolus massage for arthritis, pain & inflammation. Kerala Ayurvedic therapy at Vaidya Vrindavanam, Haripad, Alappuzha.',
  'elakizhi':
    'Elakizhi — medicinal leaf bolus massage in warm oil for arthritis, muscle pain & stiffness. Kerala Ayurvedic therapy at Vaidya Vrindavanam, Haripad.',
  'jambeera-pinda-swedam':
    'Jambeera Pinda Swedam — citrus and herbal bolus therapy for joint pain, sports injuries & muscle recovery at Vaidya Vrindavanam, Haripad, Kerala.',
  'katee-greeva-vasthi':
    'Katee Vasthi & Greeva Vasthi — warm medicated oil pooling for lower back pain and cervical spondylosis at Vaidya Vrindavanam, Haripad, Alappuzha.',
  'marma-chikitsa':
    'Marma Chikitsa (vital energy point therapy) with chiropractic care — Vaidya Vrindavanam\'s signature treatment for chronic pain in Haripad, Kerala.',
  'nasyam':
    'Nasyam nasal oil therapy for sinusitis, migraines, cervical spondylosis & neurological conditions. Authentic Panchakarma at Vaidya Vrindavanam, Haripad.',
  'njavara-kizhi':
    'Njavara Kizhi (Shashtika Shali Pinda Sweda) — rice bolus therapy for paralysis, arthritis & muscle wasting. Vaidya Vrindavanam, Haripad, Kerala.',
  'njavara-theppu':
    'What is Njavara Theppu? Warm Njavara rice paste in herbal milk, left on the skin 30–45 min. Benefits for skin, scalp & muscle, and sessions in Haripad.',
  'pichu':
    'Pichu — warm medicated oil pad for localised pain in joints, spine & head. Gentle Kerala Ayurvedic therapy at Vaidya Vrindavanam, Haripad, Alappuzha.',
  'pizhichil':
    'Pizhichil — Kerala\'s royal oil bath treatment for paralysis, arthritis & full-body rejuvenation. Authentic Panchakarma at Vaidya Vrindavanam, Haripad.',
  'raktamoksham':
    'Raktamoksham bloodletting therapy for skin disorders, Pitta conditions & chronic inflammation. Classical Panchakarma at Vaidya Vrindavanam, Haripad, Kerala.',
  'shirodhara':
    'Shirodhara — warm oil stream on the forehead for stress, anxiety, insomnia & migraines. Signature Kerala Ayurveda at Vaidya Vrindavanam, Haripad, Alappuzha.',
  'thalam':
    'Thalam herbal paste on the crown for headaches, insomnia, stress & mental clarity. Calming Ayurvedic treatment at Vaidya Vrindavanam, Haripad, Kerala.',
  'tharpanam':
    'Tharpanam — medicated ghee eye therapy for dry eyes, myopia, eye strain & degenerative conditions. Ayurveda at Vaidya Vrindavanam, Haripad, Kerala.',
  'udwarthanam':
    'Udwarthanam dry herbal powder massage for weight loss, cellulite & Kapha detox. Stimulating Ayurvedic therapy at Vaidya Vrindavanam, Haripad, Kerala.',
  'uzhichil':
    'Uzhichil — traditional Kerala deep pressure massage for muscle tension, sports recovery & circulation. Book at Vaidya Vrindavanam, Haripad, Alappuzha.',
  'vamanam':
    'Vamanam therapeutic emesis for Kapha detox, bronchial asthma, skin disorders & obesity. Classical Panchakarma at Vaidya Vrindavanam, Haripad, Kerala.',
  'vasthi':
    'Vasthi medicated enema — the most powerful Panchakarma therapy for Vata disorders, sciatica, constipation & IBS at Vaidya Vrindavanam, Haripad.',
};

export const packageSeoDescriptions: Record<string, string> = {
  'karkidaka-chikitsa':
    'Authentic Karkidaka Chikitsa packages in Haripad, Kerala. 7/14/21-day monsoon Ayurveda detox by certified Vaidyas. Operating since 2014. WhatsApp to book.',
};

// Per-slug title overrides for treatments whose auto-generated titles exceed 60 chars.
// Slug → title string WITHOUT the " | Vaidya Vrindavanam" suffix (SEO.astro appends that).
export const treatmentSeoTitles: Record<string, string> = {
  'katee-greeva-vasthi':    'Kati & Greeva Vasthi Haripad',
  'choorna-pinda-swedam':   'Choorna Pinda Swedam Haripad',
  'jambeera-pinda-swedam':  'Jambeera Pinda Swedam Haripad',
  'abhyangam-swedam':       'Abhyangam Swedam Haripad',
  'marma-chikitsa':         'Marma Chikitsa Haripad',
  'njavara-kizhi':          'Njavara Kizhi Haripad',
  'njavara-theppu':         'Njavara Theppu: Benefits & Procedure',
};

// Per-slug title overrides for Sanity blog posts. Visible article headings stay
// editorial; these are compact SERP titles before SEO.astro appends the brand.
export const blogSeoTitles: Record<string, string> = {
  'ayurvedic-daily-routine': 'Dinacharya Daily Routine',
  'what-is-panchakarma': 'What is Panchakarma?',
  'marma-chikitsa': 'Marma Chikitsa Guide',
};

export const conditionSeoDescriptions: Record<string, string> = {
  'arthritis':
    'Ayurvedic treatment for arthritis & joint pain in Kerala — osteoarthritis, rheumatoid arthritis. Personalised Panchakarma at Vaidya Vrindavanam, Haripad.',
  'asthma':
    'Ayurvedic treatment for asthma & respiratory conditions in Kerala — bronchial asthma, sinusitis, allergic rhinitis. Vaidya Vrindavanam, Haripad, Alappuzha.',
  'diabetes':
    'Ayurvedic management of Type 2 diabetes & insulin resistance in Kerala. Root-cause metabolic correction at Vaidya Vrindavanam, Haripad, Alappuzha.',
  'geriatric-care':
    'Ayurvedic geriatric care in Kerala — Rasayana rejuvenation, healthy ageing, mobility & immunity support at Vaidya Vrindavanam, Haripad, Alappuzha.',
  'hypertension':
    'Ayurvedic treatment for high blood pressure in Kerala — natural management through Panchakarma & dosha balance. Vaidya Vrindavanam, Haripad, Alappuzha.',
  'infertility':
    'Ayurvedic infertility treatment in Kerala — support for male & female reproductive health, hormonal balance & conception. Vaidya Vrindavanam, Haripad.',
  'obesity':
    'Ayurvedic weight loss treatment in Kerala — sustainable body composition, Udwarthanam & metabolic correction at Vaidya Vrindavanam, Haripad, Alappuzha.',
  'skin-disorders':
    'Ayurvedic skin treatment in Kerala for psoriasis, eczema, dermatitis & acne. Root-cause blood purification at Vaidya Vrindavanam, Haripad, Alappuzha.',
  'stress-anxiety':
    'Ayurvedic treatment for stress & anxiety in Kerala — Shirodhara, Thalam & calming Panchakarma for insomnia & mental wellness. Vaidya Vrindavanam, Haripad.',
  'varicose-veins':
    'Ayurvedic treatment for varicose veins in Kerala — Raktamoksham & venous therapies for leg pain and vein health. Vaidya Vrindavanam, Haripad, Alappuzha.',
  'womens-health':
    'Ayurvedic women\'s health care in Kerala — PCOS, menstrual disorders, menopause & reproductive wellness with Dr. Ganga, Vaidya Vrindavanam, Haripad.',
  'back-pain':
    'Ayurvedic treatment for back pain & sciatica in Haripad, Kerala — Kati Vasthi, Vasti & Marma Chikitsa. Vaidya Vrindavanam, NH-66, Alappuzha.',
};
