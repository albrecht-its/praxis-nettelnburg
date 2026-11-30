import {
  Stethoscope, Syringe, ClipboardCheck, ShieldCheck, Baby, HeartPulse, Gauge, Wind, Home, Users, Activity, HandHeart, Bone, Hand, GraduationCap, Network,
  Zap, Lightbulb, Bike, Leaf, Pill, Thermometer, Smile, Award, type LucideIcon,
} from 'lucide-react';

export type Item = { icon: LucideIcon; title: string; text: string };

export const FOCUS: Item[] = [
  { icon: Stethoscope, title: 'Klassische Hausarztmedizin', text: 'Ihre erste Anlaufstelle – mit Zeit für das Gespräch und Blick auf den ganzen Menschen.' },
  { icon: HandHeart, title: 'Palliativmedizin', text: 'Begleitung in schwerer Krankheit, mit Ruhe, Respekt und Linderung von Beschwerden.' },
  { icon: Bone, title: 'Mechanische Diagnostik und Therapie nach Robin McKenzie', text: 'Für orthopädische Beschwerden wie Rücken-, Nacken- und Gelenkprobleme.' },
  { icon: Hand, title: 'Chirotherapie', text: 'Manuelle Behandlung durch Dr. Frank Stüven.' },
  { icon: GraduationCap, title: 'Lehrpraxis', text: 'Lehrpraxis der Medizinischen Fakultät der Universität Hamburg.' },
  { icon: Network, title: 'Hausarztzentrierte Versorgung', text: 'Wir nehmen an der Hausarztzentrierten Versorgung (HzV) teil.' },
];

export const SERVICE_GROUPS: { title: string; items: Item[] }[] = [
  {
    title: 'Behandlung & Vorsorge',
    items: [
      { icon: Stethoscope, title: 'Allgemeinmedizinische Erkrankungen', text: 'Behandlung aller allgemeinmedizinischen Erkrankungen, Überweisung bei Bedarf.' },
      { icon: Syringe, title: 'Impfungen', text: 'Grippe, Tetanus, Diphtherie, Hepatitis, Polio, FSME, Keuchhusten, HPV u. a.' },
      { icon: ClipboardCheck, title: 'Check-up ab 35', text: 'Alle 3 Jahre – in der HzV alle 2 Jahre.' },
      { icon: ClipboardCheck, title: 'Check-up 18–34 Jahre', text: 'Einmaliger Gesundheits-Check-up.' },
      { icon: ShieldCheck, title: 'Krebsvorsorge für Männer', text: 'Ab 50 Jahren.' },
    ],
  },
  {
    title: 'Jugendliche',
    items: [
      { icon: Baby, title: 'Jugenduntersuchungen', text: 'J1 und J2.' },
      { icon: Users, title: 'Jugendarbeitsschutzuntersuchung', text: 'Vor dem Start ins Berufsleben.' },
    ],
  },
  {
    title: 'Diagnostik',
    items: [
      { icon: HeartPulse, title: 'EKG', text: 'Elektrokardiogramm in der Praxis.' },
      { icon: Gauge, title: '24-Stunden-Blutdruckmessung', text: 'Langzeitmessung im Alltag.' },
      { icon: Wind, title: 'Lungenfunktionsprüfung', text: 'Zur Beurteilung der Atemwege.' },
    ],
  },
  {
    title: 'Hausbesuche & chronische Erkrankungen',
    items: [
      { icon: Home, title: 'Hausbesuche', text: 'Nach Rücksprache mit dem Arzt.' },
      { icon: Home, title: 'Hausbesuche durch NäPa/VERAH', text: 'Durch qualifizierte nichtärztliche Praxisassistentinnen.' },
      { icon: Activity, title: 'DMP-Programme', text: 'Für Diabetes, KHK, Asthma und COPD.' },
    ],
  },
];

export const SUSTAINABILITY: Item[] = [
  { icon: Award, title: 'Zertifiziertes Konzept', text: 'Unser Nachhaltigkeitskonzept entstand im Rahmen des EFQM-Qualitätsmanagements – gemeinsam mit dem AQUA-Institut entwickelt und zertifiziert.' },
  { icon: Zap, title: 'Ökostrom', text: 'Die Praxis wird mit Ökostrom betrieben.' },
  { icon: Lightbulb, title: 'LED-Beleuchtung', text: 'Sparsames Licht in allen Räumen.' },
  { icon: Bike, title: 'Zu Fuß, mit Rad oder Bus', text: 'Wir fördern den Weg ohne Auto – und laden Sie herzlich ein, es uns gleichzutun.' },
  { icon: Leaf, title: 'Weniger Abfall', text: 'Informationsmaterialien stellen wir bevorzugt digital bereit.' },
  { icon: Pill, title: 'Medikamente mit Maß', text: 'Nur wenn nötig – wir prüfen Medikationen regelmäßig (Deprescribing) und setzen, wo möglich, Pulverinhalatoren statt Treibgas-Sprays ein.' },
  { icon: Thermometer, title: 'Hitzeschutzplan', text: 'An heißen Tagen: Telefonsprechstunde und frühe Termine für gefährdete Patientinnen und Patienten.' },
  { icon: Smile, title: 'Gutes Arbeiten', text: 'Mitarbeiterzufriedenheit, regelmäßige Fortbildung und flexible Arbeitsmodelle.' },
];
