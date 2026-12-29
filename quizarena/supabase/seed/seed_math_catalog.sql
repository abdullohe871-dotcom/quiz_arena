-- QuizFlow Seed: 10 Math Subjects, 36 Grade Classes, 630 Math Tests
insert into public.math_subjects (slug, name_uz, name_en, name_ru, description_uz, subject_type, accent_color, sort_order, tests_count, questions_per_test)
values
  ('arifmetika', 'Arifmetika', 'Arithmetic', 'Арифметика', 'Qo''shish, ayirish, ko''paytirish, bo''lish, kasrlar, foizlar va darajalar bo''yicha 15 ta bosqichma-bosqich test.', 'standard', '#7C3AED', 1, 15, 20),
  ('algebra', 'Algebra', 'Algebra', 'Алгебра', 'Algebraik ifodalar, ko''phadlar, ildizlar, logarifmlar va progressiyalar bo''yicha 15 ta test.', 'standard', '#6D28D9', 2, 15, 20),
  ('geometriya', 'Geometriya', 'Geometry', 'Геометрия', 'Burchaklar, uchburchaklar, to''rtburchaklar, aylana, perimetr, yuz va hajm bo''yicha 15 ta test.', 'standard', '#5B21B6', 3, 15, 20),
  ('trigonometriya', 'Trigonometriya', 'Trigonometry', 'Тригонометрия', 'Sinus, kosinus, tangens, radian o''lchovi va asosiy trigonometrik ayniyatlar bo''yicha 15 ta test.', 'standard', '#4C1D95', 4, 15, 20),
  ('statistika', 'Statistika', 'Statistics', 'Статистика', 'O''rtacha arifmetik, mediana, moda, tarqalish kengligi va ma''lumotlar tahlili bo''yicha 15 ta test.', 'standard', '#9333EA', 5, 15, 20),
  ('matematik-analiz', 'Matematik analiz', 'Calculus', 'Математический анализ', 'Limitlar, hosilalar, funksiyalarni tekshirish va aniq/noaniq integrallar bo''yicha 15 ta test.', 'standard', '#7E22CE', 6, 15, 20),
  ('tenglamalar', 'Tenglamalar', 'Equations', 'Уравнения', '1-sinfdan 9-sinfgacha sinfga mos sodda, chiziqli, kasr va kvadrat tenglamalar.', 'class_based', '#8B5CF6', 7, 15, 20),
  ('matematik-mantiq', 'Matematik mantiq', 'Mathematical Logic', 'Математическая логика', '1–9-sinflar uchun ketma-ketliklar, mantiqiy mulohazalar, qonuniyatlar va topshiriqlar.', 'class_based', '#A855F7', 8, 15, 20),
  ('masala-yechish', 'Masala yechish', 'Problem Solving', 'Решение задач', '1–9-sinflar uchun matnli masalalar, harakat, ish, foiz va ko''p bosqichli masalalar.', 'class_based', '#6366F1', 9, 15, 20),
  ('ehtimollik', 'Ehtimollik', 'Probability', 'Вероятность', '1–9-sinflar uchun imkoniyat, tasodifiy hodisalar, kasr va foizli ehtimollik masalalari.', 'class_based', '#9333EA', 10, 15, 20)
on conflict (slug) do update set name_uz = excluded.name_uz, description_uz = excluded.description_uz;


-- Seed grades 1-9 for the 4 class-based subjects
insert into public.math_classes (subject_id, grade, title_uz, tests_count)
select s.id, g, g || '-sinf', 15
from public.math_subjects s
cross join generate_series(1, 9) as g
where s.subject_type = 'class_based'
on conflict (subject_id, grade) do nothing;

-- Seed 15 tests per standard subject
insert into public.math_tests (subject_id, class_id, grade, test_number, title, difficulty, questions_count)
select s.id, null, null, t, 'Test ' || lpad(t::text, 2, '0'),
  case when t <= 5 then 'easy' when t <= 10 then 'medium' else 'hard' end, 20
from public.math_subjects s
cross join generate_series(1, 15) as t
where s.subject_type = 'standard'
on conflict (subject_id, test_number) where grade is null do nothing;

-- Seed 15 tests per class for the 4 class-based subjects
insert into public.math_tests (subject_id, class_id, grade, test_number, title, difficulty, questions_count)
select s.id, c.id, c.grade, t, 'Test ' || lpad(t::text, 2, '0'),
  case when t <= 5 then 'easy' when t <= 10 then 'medium' else 'hard' end, 20
from public.math_subjects s
join public.math_classes c on c.subject_id = s.id
cross join generate_series(1, 15) as t
where s.subject_type = 'class_based'
on conflict (subject_id, grade, test_number) where grade is not null do nothing;
