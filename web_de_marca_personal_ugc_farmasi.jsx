import React, { useMemo, useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dumbbell, Calculator, Utensils, ExternalLink, Shuffle } from "lucide-react";

// Utilidad: scroll suave a secciones
const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// Fila de ejercicio con alternativa y link a YouTube
function ExerciseRow({ name, warmupText, effectiveText, restText, videoUrl, altName, altVideoUrl }: {
  name: string;
  warmupText: string;
  effectiveText: string;
  restText: string;
  videoUrl?: string;
  altName?: string;
  altVideoUrl?: string;
}) {
  const [alt, setAlt] = useState(false);
  const shown = alt && altName ? { n: altName, v: altVideoUrl } : { n: name, v: videoUrl };
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-3 sm:p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="font-semibold text-white">{shown.n}</div>
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
          <span className="rounded bg-neutral-800 px-2 py-1 text-neutral-200">Calentamiento: <b className="text-white">{warmupText}</b></span>
          <span className="rounded bg-neutral-800 px-2 py-1 text-neutral-200">Efectivas: <b className="text-white">{effectiveText}</b></span>
          <span className="rounded bg-neutral-800 px-2 py-1 text-neutral-200">Descanso: <b className="text-white">{restText}</b></span>
          {shown.v && (
            <a href={shown.v} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded bg-amber-500 px-2 py-1 text-black hover:bg-amber-400">
              Ver en YouTube <ExternalLink className="h-3.5 w-3.5"/>
            </a>
          )}
        </div>
      </div>
      {altName && altVideoUrl && (
        <div className="mt-2 text-right">
          <button className="text-xs text-fuchsia-400 underline" onClick={()=>setAlt(v=>!v)}>
            {alt ? "Volver al ejercicio principal" : "Ver alternativa (si la máquina está ocupada)"}
          </button>
        </div>
      )}
    </div>
  );
}

export default function ENTRENA_FUERTE() {
  // === Calculadoras ===
  const [sex, setSex] = useState("f");
  const [age, setAge] = useState(32);
  const [height, setHeight] = useState(165); // cm
  const [weight, setWeight] = useState(65); // kg
  const [activity, setActivity] = useState(1.375);

  const bmi = useMemo(() => {
    const m = height / 100;
    if (m <= 0) return "0.0";
    return (weight / (m * m)).toFixed(1);
  }, [height, weight]);

  const tdee = useMemo(() => {
    const bmr = sex === "m" ? 10 * weight + 6.25 * height - 5 * age + 5 : 10 * weight + 6.25 * height - 5 * age - 161;
    return Math.max(0, Math.round(bmr * activity));
  }, [sex, age, height, weight, activity]);

  // === Conversor de alimentos + foto ===
  const FOOD_DB = [
    // PROTEÍNAS ANIMALES
    { name: "Pollo (pechuga cocida)", kcalPer100: 165, protein: 31, carbs: 0, fat: 3.6 },
    { name: "Pavo (pechuga cocida)", kcalPer100: 135, protein: 29, carbs: 0, fat: 1 },
    { name: "Ternera magra (cocida)", kcalPer100: 217, protein: 26, carbs: 0, fat: 12 },
    { name: "Lomo de cerdo (cocido)", kcalPer100: 242, protein: 27, carbs: 0, fat: 14 },
    { name: "Jamón cocido", kcalPer100: 145, protein: 18, carbs: 1, fat: 7 },
    { name: "Clara de huevo", kcalPer100: 52, protein: 11, carbs: 0.7, fat: 0.2 },
    { name: "Huevo (entero)", kcalPer100: 155, protein: 13, carbs: 1.1, fat: 11 },
    { name: "Atún en agua", kcalPer100: 132, protein: 29, carbs: 0, fat: 1.3 },
    { name: "Salmón", kcalPer100: 208, protein: 20, carbs: 0, fat: 13 },
    { name: "Bonito", kcalPer100: 144, protein: 24, carbs: 0, fat: 5 },
    { name: "Sardinas (enlatadas, escurridas)", kcalPer100: 208, protein: 24, carbs: 0, fat: 12 },
    { name: "Merluza", kcalPer100: 90, protein: 18, carbs: 0, fat: 2 },
    { name: "Bacalao", kcalPer100: 82, protein: 18, carbs: 0, fat: 0.7 },
    { name: "Queso fresco batido 0%", kcalPer100: 55, protein: 10, carbs: 4, fat: 0.2 },
    { name: "Yogur griego desnatado", kcalPer100: 63, protein: 10, carbs: 3.6, fat: 0.4 },
    { name: "Requesón (cottage)", kcalPer100: 98, protein: 11, carbs: 3.4, fat: 4.3 },

    // PROTEÍNAS VEGETALES
    { name: "Tofu firme", kcalPer100: 76, protein: 8, carbs: 1.9, fat: 4.8 },
    { name: "Tempeh", kcalPer100: 192, protein: 20, carbs: 7.6, fat: 11 },
    { name: "Seitán", kcalPer100: 120, protein: 25, carbs: 3, fat: 1.8 },
    { name: "Lentejas cocidas", kcalPer100: 116, protein: 9, carbs: 20, fat: 0.4 },
    { name: "Garbanzos cocidos", kcalPer100: 164, protein: 8.9, carbs: 27.4, fat: 2.6 },
    { name: "Alubias cocidas", kcalPer100: 127, protein: 8.7, carbs: 22, fat: 0.5 },

    // CARBOHIDRATOS CEREALES/TUBÉRCULOS
    { name: "Arroz blanco cocido", kcalPer100: 130, protein: 2.4, carbs: 28, fat: 0.3 },
    { name: "Arroz integral cocido", kcalPer100: 123, protein: 2.7, carbs: 25.6, fat: 1 },
    { name: "Pasta cocida", kcalPer100: 157, protein: 5.8, carbs: 30.9, fat: 0.9 },
    { name: "Quinoa cocida", kcalPer100: 120, protein: 4.4, carbs: 21.3, fat: 1.9 },
    { name: "Cuscús cocido", kcalPer100: 112, protein: 3.8, carbs: 23.2, fat: 0.2 },
    { name: "Avena", kcalPer100: 389, protein: 16.9, carbs: 66.3, fat: 6.9 },
    { name: "Pan blanco", kcalPer100: 265, protein: 9, carbs: 49, fat: 3.2 },
    { name: "Pan integral", kcalPer100: 246, protein: 13, carbs: 41, fat: 4.2 },
    { name: "Patata cocida", kcalPer100: 87, protein: 1.9, carbs: 20, fat: 0.1 },
    { name: "Boniato (batata) cocido", kcalPer100: 90, protein: 2, carbs: 21, fat: 0.1 },
    { name: "Maíz dulce cocido", kcalPer100: 96, protein: 3.4, carbs: 21, fat: 1.5 },
    { name: "Arepa (maíz)", kcalPer100: 218, protein: 5.5, carbs: 45, fat: 2.6 },
    { name: "Tortilla de trigo", kcalPer100: 300, protein: 8, carbs: 49, fat: 7.4 },

    // FRUTAS (carbs simples + fibra)
    { name: "Plátano", kcalPer100: 89, protein: 1.1, carbs: 23, fat: 0.3 },
    { name: "Manzana", kcalPer100: 52, protein: 0.3, carbs: 14, fat: 0.2 },
    { name: "Naranja", kcalPer100: 47, protein: 0.9, carbs: 12, fat: 0.1 },
    { name: "Fresas", kcalPer100: 33, protein: 0.7, carbs: 8, fat: 0.3 },
    { name: "Arándanos", kcalPer100: 57, protein: 0.7, carbs: 14.5, fat: 0.3 },
    { name: "Uvas", kcalPer100: 69, protein: 0.7, carbs: 18, fat: 0.2 },
    { name: "Piña", kcalPer100: 50, protein: 0.5, carbs: 13, fat: 0.1 },
    { name: "Sandía", kcalPer100: 30, protein: 0.6, carbs: 8, fat: 0.2 },

    // VERDURAS (muy bajas en kcal)
    { name: "Brócoli", kcalPer100: 34, protein: 2.8, carbs: 7, fat: 0.4 },
    { name: "Espinacas", kcalPer100: 23, protein: 2.9, carbs: 3.6, fat: 0.4 },
    { name: "Lechuga", kcalPer100: 15, protein: 1.4, carbs: 2.9, fat: 0.2 },
    { name: "Zanahoria", kcalPer100: 41, protein: 0.9, carbs: 10, fat: 0.2 },
    { name: "Tomate", kcalPer100: 18, protein: 0.9, carbs: 3.9, fat: 0.2 },
    { name: "Calabacín", kcalPer100: 17, protein: 1.2, carbs: 3.1, fat: 0.3 },
    { name: "Pimiento rojo", kcalPer100: 31, protein: 1, carbs: 6, fat: 0.3 },

    // GRASAS Y FRUTOS SECOS
    { name: "Aceite de oliva", kcalPer100: 884, protein: 0, carbs: 0, fat: 100 },
    { name: "Mantequilla", kcalPer100: 717, protein: 0.9, carbs: 0.1, fat: 81 },
    { name: "Aguacate", kcalPer100: 160, protein: 2, carbs: 9, fat: 15 },
    { name: "Cacahuetes", kcalPer100: 567, protein: 25.8, carbs: 16.1, fat: 49.2 },
    { name: "Almendras", kcalPer100: 579, protein: 21, carbs: 22, fat: 50 },
    { name: "Nueces", kcalPer100: 654, protein: 15, carbs: 14, fat: 65 },
    { name: "Anacardos", kcalPer100: 553, protein: 18, carbs: 30, fat: 44 },
    { name: "Semillas de chía", kcalPer100: 486, protein: 16, carbs: 42, fat: 31 },
    { name: "Semillas de lino", kcalPer100: 534, protein: 18, carbs: 29, fat: 42 },

    // LÁCTEOS Y BEBIDAS
    { name: "Leche desnatada", kcalPer100: 35, protein: 3.4, carbs: 5, fat: 0.1 },
    { name: "Leche semidesnatada", kcalPer100: 47, protein: 3.4, carbs: 5, fat: 1.6 },
    { name: "Leche entera", kcalPer100: 61, protein: 3.2, carbs: 4.8, fat: 3.3 },
    { name: "Bebida de soja (sin azúcar)", kcalPer100: 33, protein: 3.3, carbs: 0.7, fat: 1.8 },
    { name: "Bebida de almendra (sin azúcar)", kcalPer100: 15, protein: 0.6, carbs: 0.3, fat: 1.1 },

    // AZÚCARES Y DULCES
    { name: "Azúcar", kcalPer100: 387, protein: 0, carbs: 100, fat: 0 },
    { name: "Miel", kcalPer100: 304, protein: 0.3, carbs: 82, fat: 0 },
    { name: "Chocolate negro 85%", kcalPer100: 600, protein: 7.8, carbs: 19, fat: 52 },
    { name: "Galletas tipo maría", kcalPer100: 444, protein: 7, carbs: 75, fat: 12 },
  ];
  const [foodQuery, setFoodQuery] = useState("");
  const [grams, setGrams] = useState(100);
  const [photoResult, setPhotoResult] = useState<{ preview: string; items: string[]; kcal: number; p: number; c: number; f: number } | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const filteredFood = FOOD_DB.filter((f) => f.name.toLowerCase().includes(foodQuery.toLowerCase()));

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    // NOTA: Demo sin IA real. Conecta a un servicio externo para detección real si lo deseas.
    setPhotoResult({ preview: url, items: ["Detección de ejemplo"], kcal: 450, p: 30, c: 55, f: 12 });
  };

  // === Dieta personalizada según calorías ===
  const [dietGoal, setDietGoal] = useState("deficit"); // deficit | mantenimiento | superavit
  const targetCalories = useMemo(() => {
    if (!tdee) return 0;
    if (dietGoal === "deficit") return Math.max(1200, Math.round(tdee - 400));
    if (dietGoal === "superavit") return Math.round(tdee + 250);
    return tdee; // mantenimiento
  }, [tdee, dietGoal]);

  // Macros: proteína 1.8 g/kg, grasa 0.8 g/kg, resto en carbos
  const proteinG = useMemo(() => Math.max(60, Math.round(weight * 1.8)), [weight]);
  const fatG = useMemo(() => Math.max(35, Math.round(weight * 0.8)), [weight]);
  const carbsG = useMemo(() => {
    const kcalFromPF = proteinG * 4 + fatG * 9;
    const remaining = Math.max(0, targetCalories - kcalFromPF);
    return Math.round(remaining / 4);
  }, [targetCalories, proteinG, fatG]);

  // Sugerencia simple de raciones por comida (aprox.)
  const meals = useMemo(() => {
    const parts = [0.25, 0.35, 0.1, 0.3]; // desayuno, comida, snack, cena
    const names = ["Desayuno", "Comida", "Merienda", "Cena"];
    const suggestions = [
      { items: ["Avena", "Leche desnatada", "Plátano" ] },
      { items: ["Pollo (pechuga cocida)", "Arroz blanco cocido", "Aceite de oliva", "Brócoli"] },
      { items: ["Yogur natural", "Nueces"] },
      { items: ["Salmón", "Patata cocida", "Brócoli"] },
    ];

    function gramsFor(foodName: string, kcalTarget: number) {
      const f = FOOD_DB.find(x=>x.name===foodName);
      if (!f) return 0;
      const g = Math.round((kcalTarget / f.kcalPer100) * 100);
      return Math.max(20, Math.min(g, 400));
    }

    return parts.map((p, i) => {
      const kcalMeal = Math.round(targetCalories * p);
      const perItem = Math.round(kcalMeal / suggestions[i].items.length);
      const gramsArr = suggestions[i].items.map(name => ({ name, grams: gramsFor(name, perItem) }));
      return { name: names[i], kcal: kcalMeal, items: gramsArr };
    });
  }, [targetCalories]);

  // === Comparador de equivalencias (kcal equivalentes) ===
  const [cmpA, setCmpA] = useState("Pollo (pechuga cocida)");
  const [cmpB, setCmpB] = useState("Lomo de cerdo (cocido)");
  const [cmpGramsA, setCmpGramsA] = useState(100);

  // Resolución de nombres desde la dieta a FOOD_DB (sin cambiar la dieta visual)
  const resolveFoodName = (name: string) => {
    const map: Record<string, string> = {
      "Yogur natural": "Yogur griego desnatado",
    };
    return map[name] || name;
  };

  const cmpRes = useMemo(() => {
    const A = FOOD_DB.find(f=>f.name===cmpA);
    const B = FOOD_DB.find(f=>f.name===cmpB);
    if (!A || !B || cmpGramsA<=0) return null;
    const kcalA = (A.kcalPer100 * cmpGramsA) / 100;
    const gramsB = Math.round((kcalA / B.kcalPer100) * 100);
    const pA = (A.protein * cmpGramsA) / 100;
    const cA = (A.carbs * cmpGramsA) / 100;
    const fA = (A.fat * cmpGramsA) / 100;
    const pB = (B.protein * gramsB) / 100;
    const cB = (B.carbs * gramsB) / 100;
    const fB = (B.fat * gramsB) / 100;
    return {
      labelA: cmpA, gramsA: cmpGramsA,
      labelB: cmpB, gramsB,
      kcalA: Math.round(kcalA), kcalB: Math.round((B.kcalPer100*gramsB)/100),
      pA: pA.toFixed(1), cA: cA.toFixed(1), fA: fA.toFixed(1),
      pB: pB.toFixed(1), cB: cB.toFixed(1), fB: fB.toFixed(1)
    };
  }, [cmpA, cmpB, cmpGramsA]);

  // Equivalencias basadas en lo que sale en la DIETA (meals)
  const [useDietEq, setUseDietEq] = useState(true);
  const [mealIdx, setMealIdx] = useState(1); // por defecto "Comida"
  const [dietAIdx, setDietAIdx] = useState(0);
  const [dietBIdx, setDietBIdx] = useState(1);

  const dietCmpRes = useMemo(() => {
    if (!meals || meals.length===0) return null;
    const m = meals[Math.min(mealIdx, meals.length-1)];
    if (!m || !m.items || m.items.length<2) return null;
    const itemA = m.items[Math.min(dietAIdx, m.items.length-1)];
    const itemB = m.items[Math.min(dietBIdx, m.items.length-1)];
    const nameA = resolveFoodName(itemA.name);
    const nameB = resolveFoodName(itemB.name);
    const A = FOOD_DB.find(f=>f.name===nameA);
    const B = FOOD_DB.find(f=>f.name===nameB);
    if (!A || !B) return null;
    const gramsA = itemA.grams;
    const kcalA = (A.kcalPer100 * gramsA) / 100;
    const gramsB = Math.round((kcalA / B.kcalPer100) * 100);
    const pA = (A.protein * gramsA) / 100;
    const cA = (A.carbs * gramsA) / 100;
    const fA = (A.fat * gramsA) / 100;
    const pB = (B.protein * gramsB) / 100;
    const cB = (B.carbs * gramsB) / 100;
    const fB = (B.fat * gramsB) / 100;
    return {
      labelA: itemA.name, gramsA,
      labelB: itemB.name, gramsB,
      kcalA: Math.round(kcalA), kcalB: Math.round((B.kcalPer100*gramsB)/100),
      pA: pA.toFixed(1), cA: cA.toFixed(1), fA: fA.toFixed(1),
      pB: pB.toFixed(1), cB: cB.toFixed(1), fB: fB.toFixed(1)
    };
  }, [meals, mealIdx, dietAIdx, dietBIdx]);

  // ==== "Tests" rápidos en consola para detectar errores comunes (no rompen la UI) para detectar errores comunes (no rompen la UI)
  useEffect(() => {
    try {
      console.assert(Array.isArray(FOOD_DB) && FOOD_DB.length > 10, "FOOD_DB debería tener elementos");
      const sugar = FOOD_DB.find(f => f.name === "Azúcar");
      if (sugar) {
        console.assert(sugar.kcalPer100 === 387, "Azúcar debería ser 387 kcal/100g");
      }
      // Equivalencia básica: A vs A misma cantidad => mismas kcal
      const A = FOOD_DB[0];
      if (A) {
        const kcal100 = (A.kcalPer100 * 100) / 100;
        console.assert(Math.round(kcal100) === A.kcalPer100, "Equivalencia básica A==A");
      }
    } catch (e) {
      console.warn("Auto-tests fallaron", e);
    }
  }, []);

  // Helpers para textos de series/descansos por modo
  const defEff = (range: string) => `1–2×${range}`;
  const volEff = (range: string) => `3–4×${range}`;
  const defRest60 = "60–75s";
  const defRest45 = "45–60s";
  const defRest90 = "90–120s";
  const volRest = "90–120s";

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-800 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-600 to-amber-500">
              <Dumbbell className="h-4 w-4 text-white" />
            </div>
            <span className="font-extrabold tracking-wide">ENTRENA FUERTE</span>
          </div>
          <nav className="hidden gap-6 md:flex">
            <button onClick={() => scrollToId("inicio")} className="text-sm text-neutral-300 hover:text-white">Inicio</button>
            <button onClick={() => scrollToId("entrenamientos")} className="text-sm text-neutral-300 hover:text-white">Entrenamientos</button>
            <button onClick={() => scrollToId("calculadoras")} className="text-sm text-neutral-300 hover:text-white">Calculadora</button>
            <button onClick={() => scrollToId("dieta")} className="text-sm text-neutral-300 hover:text-white">Dieta</button>
            <button onClick={() => scrollToId("conversor")} className="text-sm text-neutral-300 hover:text-white">Conversor</button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(217,70,239,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(245,158,11,0.15),transparent_50%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-14 md:grid-cols-2 md:gap-8 md:py-20">
          <div>
            <Badge className="mb-4 bg-fuchsia-600 hover:bg-fuchsia-700">Tu progreso empieza hoy</Badge>
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">ENTRENA FUERTE</h1>
            <p className="mt-3 text-neutral-300 md:text-lg">Dividido por grupos musculares, con enlaces a video, series y descansos. Sin distracciones.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button className="bg-amber-500 text-black hover:bg-amber-400" onClick={() => scrollToId("entrenamientos")}>Ver entrenamientos</Button>
              <Button variant="outline" className="border-fuchsia-600 text-fuchsia-300 hover:bg-fuchsia-600/10" onClick={() => scrollToId("calculadoras")}>Calcular TDEE</Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video w-full rounded-3xl bg-gradient-to-tr from-neutral-900 to-neutral-800 p-2 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]" />
          </div>
        </div>
      </section>

      {/* ENTRENAMIENTOS */}
      <section id="entrenamientos" className="border-t border-neutral-800 bg-neutral-950">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="text-2xl font-bold md:text-3xl">Entrenamientos</h2>
          <p className="mt-2 text-neutral-300">Secuencia y volumen como pediste • 2 calentamientos + 1–2 efectivas • Alternativas incluidas</p>

          <Tabs defaultValue="definicion" className="mt-6">
            <TabsList className="flex flex-wrap gap-2">
              <TabsTrigger value="definicion">Definición</TabsTrigger>
              <TabsTrigger value="volumen">Volumen</TabsTrigger>
            </TabsList>

            {/* DEFINICIÓN */}
            <TabsContent value="definicion">
              {/* Día 1: Pecho (4) + Hombros (3) */}
              <div className="mt-6">
                <h3 className="mb-3 text-xl font-semibold">Día 1 — Pecho y Hombros</h3>
                <div className="grid gap-3">
                  {/* Pecho (4) */}
                  <ExerciseRow name="Press de banca con barra" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest60} videoUrl="https://youtu.be/rT7DgCr-3pg" altName="Press con mancuernas en banco" altVideoUrl="https://youtu.be/VmB1G1K7v94" />
                  <ExerciseRow name="Press inclinado con mancuernas" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest60} videoUrl="https://youtu.be/DbFgADa2PL8" altName="Press inclinado en máquina" altVideoUrl="https://youtu.be/2w0gZ5Sx7II" />
                  <ExerciseRow name="Aperturas con mancuernas" warmupText="2×15 ligero" effectiveText={defEff("15") } restText={defRest45} videoUrl="https://youtu.be/eozdVDA78K0" altName="Contractora (pec deck)" altVideoUrl="https://youtu.be/vAKtFZVb_P8" />
                  <ExerciseRow name="Fondos en paralelas (pecho)" warmupText="2×10 asistido" effectiveText={defEff("10–15")} restText={defRest90} videoUrl="https://youtu.be/2z8JmcrW-As" altName="Press declinado" altVideoUrl="https://youtu.be/1FWDde2IEPg" />
                  {/* Hombros (3) */}
                  <ExerciseRow name="Press militar con mancuernas" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest60} videoUrl="https://youtu.be/0JfYxMRsUCQ" altName="Press militar en máquina" altVideoUrl="https://youtu.be/0t2xZf3Nf5E" />
                  <ExerciseRow name="Elevaciones laterales" warmupText="2×15 ligero" effectiveText={defEff("15")} restText={defRest45} videoUrl="https://youtu.be/3VcKaXpzqRo" altName="Laterales en polea" altVideoUrl="https://youtu.be/j8Q2bYQ0Ck8" />
                  <ExerciseRow name="Pájaro con mancuernas" warmupText="2×15 ligero" effectiveText={defEff("15")} restText={defRest45} videoUrl="https://youtu.be/w_4H9Q3Du4k" altName="Face pull" altVideoUrl="https://youtu.be/rep-qVOkqgk" />
                </div>
              </div>

              {/* Día 2: Cuádriceps (4) + Femorales (3) */}
              <div className="mt-8">
                <h3 className="mb-3 text-xl font-semibold">Día 2 — Cuádriceps y Femorales</h3>
                <div className="grid gap-3">
                  {/* Cuádriceps (4) */}
                  <ExerciseRow name="Sentadilla con barra" warmupText="2×10 ligero" effectiveText={defEff("12–15")} restText={defRest90} videoUrl="https://youtu.be/Dy28eq2PjcM" altName="Prensa de piernas" altVideoUrl="https://youtu.be/IZxyjW7MPJQ" />
                  <ExerciseRow name="Prensa de piernas" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest90} videoUrl="https://youtu.be/IZxyjW7MPJQ" altName="Sentadilla goblet" altVideoUrl="https://youtu.be/6xw9vKk5a8Q" />
                  <ExerciseRow name="Extensión de cuádriceps (máquina)" warmupText="2×15 ligero" effectiveText={defEff("12–15")} restText={defRest60} videoUrl="https://youtu.be/YyvSfVjQeL0" altName="Paso al cajón (step-up)" altVideoUrl="https://youtu.be/qVCbrP3hHAA" />
                  <ExerciseRow name="Zancadas caminando" warmupText="2×12 ligero" effectiveText={defEff("12–15 c/p")} restText={defRest60} videoUrl="https://youtu.be/wrwwXE_x-pQ" altName="Sentadilla búlgara" altVideoUrl="https://youtu.be/2C-uNgKwPLE" />
                  {/* Femorales (3) */}
                  <ExerciseRow name="Peso muerto rumano" warmupText="2×10 ligero" effectiveText={defEff("12–15")} restText={defRest90} videoUrl="https://youtu.be/2SHsk9AzdjA" altName="Peso muerto con mancuernas" altVideoUrl="https://youtu.be/2WdJEkeC2YQ" />
                  <ExerciseRow name="Curl femoral en máquina" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest60} videoUrl="https://youtu.be/1Tq3QdYUuHs" altName="Curl femoral tumbado" altVideoUrl="https://youtu.be/wsT9E2Q2YQk" />
                  <ExerciseRow name="Buenos días (barra ligera)" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest90} videoUrl="https://youtu.be/vm5M8VZcCwY" altName="Hip hinge con banda" altVideoUrl="https://youtu.be/8Z3c8Zz5ZpY" />
                </div>
              </div>

              {/* Día 3: Espalda (5) + Abdomen (2) */}
              <div className="mt-8">
                <h3 className="mb-3 text-xl font-semibold">Día 3 — Espalda y Abdomen</h3>
                <div className="grid gap-3">
                  {/* Espalda (5) */}
                  <ExerciseRow name="Jalón al pecho" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest60} videoUrl="https://youtu.be/CAwf7n6Luuc" altName="Dominadas asistidas" altVideoUrl="https://youtu.be/tG2o2Lc8U5Q" />
                  <ExerciseRow name="Remo con mancuerna" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest60} videoUrl="https://youtu.be/roCP6wCXPqo" altName="Remo en máquina" altVideoUrl="https://youtu.be/wH3LYJH2f2Y" />
                  <ExerciseRow name="Remo con barra" warmupText="2×12 ligero" effectiveText={defEff("10–12")} restText={defRest90} videoUrl="https://youtu.be/vT2GjY_Umpw" altName="Remo en T" altVideoUrl="https://youtu.be/9ef9ZQF5JQM" />
                  <ExerciseRow name="Peso muerto" warmupText="2×5 técnico" effectiveText={defEff("5–8")} restText={defRest90} videoUrl="https://youtu.be/op9kVnSso6Q" altName="Peso muerto trap bar" altVideoUrl="https://youtu.be/1ZXobu7JvvE" />
                  <ExerciseRow name="Face pull (polea)" warmupText="2×15 ligero" effectiveText={defEff("12–15")} restText={defRest45} videoUrl="https://youtu.be/rep-qVOkqgk" altName="Pájaro con mancuernas" altVideoUrl="https://youtu.be/w_4H9Q3Du4k" />
                  {/* Abdomen (2) */}
                  <ExerciseRow name="Plancha" warmupText="2×30s" effectiveText={defEff("45–60s") } restText={defRest45} videoUrl="https://youtu.be/pSHjTRCQxIw" altName="Pallof press" altVideoUrl="https://youtu.be/i2q1cR3gX3U" />
                  <ExerciseRow name="Crunch en polea" warmupText="2×15" effectiveText={defEff("12–20")} restText={defRest45} videoUrl="https://youtu.be/9pV3v3xN3_8" altName="Crunch en suelo" altVideoUrl="https://youtu.be/Xyd_fa5zoEU" />
                </div>
              </div>

              {/* Día 4: Bíceps (3) + Tríceps (3) + Antebrazos (2) */}
              <div className="mt-8">
                <h3 className="mb-3 text-xl font-semibold">Día 4 — Bíceps, Tríceps y Antebrazos</h3>
                <div className="grid gap-3">
                  {/* Bíceps (3) */}
                  <ExerciseRow name="Curl de bíceps con barra" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest45} videoUrl="https://youtu.be/kwG2ipFRgfo" altName="Curl en polea" altVideoUrl="https://youtu.be/zC3nLlEvin4" />
                  <ExerciseRow name="Curl martillo" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest45} videoUrl="https://youtu.be/TwD-YGVP4Bk" altName="Curl inclinado mancuernas" altVideoUrl="https://youtu.be/soxrZlIl35U" />
                  <ExerciseRow name="Curl concentrado" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest45} videoUrl="https://youtu.be/soxrZlIl35U" altName="Curl spider" altVideoUrl="https://youtu.be/0AUGkch3tzc" />
                  {/* Tríceps (3) */}
                  <ExerciseRow name="Extensión de tríceps en polea" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest45} videoUrl="https://youtu.be/2-LAMcpzODU" altName="Fondos en banco" altVideoUrl="https://youtu.be/0326dy_-CzM" />
                  <ExerciseRow name="Press francés con mancuernas" warmupText="2×12 ligero" effectiveText={defEff("12–15")} restText={defRest45} videoUrl="https://youtu.be/4T9UQ4FBVXI" altName="Extensión por encima" altVideoUrl="https://youtu.be/T_6c7h9bqB0" />
                  <ExerciseRow name="Fondos en paralelas" warmupText="2×6 asistidos" effectiveText={defEff("6–10")} restText={defRest90} videoUrl="https://youtu.be/2z8JmcrW-As" altName="Rompecráneos en banco" altVideoUrl="https://youtu.be/0326dy_-CzM" />
                  {/* Antebrazos (2) */}
                  <ExerciseRow name="Curl de muñeca (barra)" warmupText="2×15 ligero" effectiveText={defEff("12–20")} restText={defRest45} videoUrl="https://youtu.be/Og0-5n0m-uY" altName="Curl muñeca mancuernas" altVideoUrl="https://youtu.be/2X1Q11QO0eI" />
                  <ExerciseRow name="Curl inverso con barra Z" warmupText="2×12 ligero" effectiveText={defEff("10–15")} restText={defRest90} videoUrl="https://youtu.be/0AUGkch3tzc" altName="Curl pronado con polea" altVideoUrl="https://youtu.be/8G6aQH5RyLw" />
                </div>
              </div>
            </TabsContent>

            {/* VOLUMEN (misma secuencia, rangos orientados a fuerza) */}
            <TabsContent value="volumen">
              {/* Día 1 */}
              <div className="mt-6">
                <h3 className="mb-3 text-xl font-semibold">Día 1 — Pecho y Hombros (Volumen)</h3>
                <div className="grid gap-3">
                  <ExerciseRow name="Press de banca con barra" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/rT7DgCr-3pg" altName="Press con mancuernas en banco" altVideoUrl="https://youtu.be/VmB1G1K7v94" />
                  <ExerciseRow name="Press inclinado con mancuernas" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/DbFgADa2PL8" altName="Press inclinado en máquina" altVideoUrl="https://youtu.be/2w0gZ5Sx7II" />
                  <ExerciseRow name="Aperturas con mancuernas" warmupText="2×12 ligero" effectiveText={volEff("10–12")} restText={volRest} videoUrl="https://youtu.be/eozdVDA78K0" altName="Contractora (pec deck)" altVideoUrl="https://youtu.be/vAKtFZVb_P8" />
                  <ExerciseRow name="Fondos en paralelas (pecho)" warmupText="2×6–8 asistido" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/2z8JmcrW-As" altName="Press declinado" altVideoUrl="https://youtu.be/1FWDde2IEPg" />
                  <ExerciseRow name="Press militar con mancuernas" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/0JfYxMRsUCQ" altName="Press militar en máquina" altVideoUrl="https://youtu.be/0t2xZf3Nf5E" />
                  <ExerciseRow name="Elevaciones laterales" warmupText="2×12 ligero" effectiveText={volEff("10–12")} restText={volRest} videoUrl="https://youtu.be/3VcKaXpzqRo" altName="Laterales en polea" altVideoUrl="https://youtu.be/j8Q2bYQ0Ck8" />
                  <ExerciseRow name="Pájaro con mancuernas" warmupText="2×12 ligero" effectiveText={volEff("10–12")} restText={volRest} videoUrl="https://youtu.be/w_4H9Q3Du4k" altName="Face pull" altVideoUrl="https://youtu.be/rep-qVOkqgk" />
                </div>
              </div>

              {/* Día 2 */}
              <div className="mt-8">
                <h3 className="mb-3 text-xl font-semibold">Día 2 — Cuádriceps y Femorales (Volumen)</h3>
                <div className="grid gap-3">
                  <ExerciseRow name="Sentadilla con barra" warmupText="2×6–8 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/Dy28eq2PjcM" altName="Prensa de piernas" altVideoUrl="https://youtu.be/IZxyjW7MPJQ" />
                  <ExerciseRow name="Prensa de piernas" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/IZxyjW7MPJQ" altName="Sentadilla goblet" altVideoUrl="https://youtu.be/6xw9vKk5a8Q" />
                  <ExerciseRow name="Extensión de cuádriceps (máquina)" warmupText="2×10–12 ligero" effectiveText={volEff("8–10")} restText={volRest} videoUrl="https://youtu.be/YyvSfVjQeL0" altName="Paso al cajón (step-up)" altVideoUrl="https://youtu.be/qVCbrP3hHAA" />
                  <ExerciseRow name="Zancadas caminando" warmupText="2×10 ligero" effectiveText={volEff("8–10 c/p")} restText={volRest} videoUrl="https://youtu.be/wrwwXE_x-pQ" altName="Sentadilla búlgara" altVideoUrl="https://youtu.be/2C-uNgKwPLE" />
                  <ExerciseRow name="Peso muerto rumano" warmupText="2×6–8 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/2SHsk9AzdjA" altName="Peso muerto con mancuernas" altVideoUrl="https://youtu.be/2WdJEkeC2YQ" />
                  <ExerciseRow name="Curl femoral en máquina" warmupText="2×8–10 ligero" effectiveText={volEff("8–10")} restText={volRest} videoUrl="https://youtu.be/1Tq3QdYUuHs" altName="Curl femoral tumbado" altVideoUrl="https://youtu.be/wsT9E2Q2YQk" />
                  <ExerciseRow name="Buenos días (barra ligera)" warmupText="2×10 ligero" effectiveText={volEff("8–10")} restText={volRest} videoUrl="https://youtu.be/vm5M8VZcCwY" altName="Hip hinge con banda" altVideoUrl="https://youtu.be/8Z3c8Zz5ZpY" />
                </div>
              </div>

              {/* Día 3 */}
              <div className="mt-8">
                <h3 className="mb-3 text-xl font-semibold">Día 3 — Espalda y Abdomen (Volumen)</h3>
                <div className="grid gap-3">
                  <ExerciseRow name="Jalón al pecho" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/CAwf7n6Luuc" altName="Dominadas asistidas" altVideoUrl="https://youtu.be/tG2o2Lc8U5Q" />
                  <ExerciseRow name="Remo con mancuerna" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/roCP6wCXPqo" altName="Remo en máquina" altVideoUrl="https://youtu.be/wH3LYJH2f2Y" />
                  <ExerciseRow name="Remo con barra" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/vT2GjY_Umpw" altName="Remo en T" altVideoUrl="https://youtu.be/9ef9ZQF5JQM" />
                  <ExerciseRow name="Peso muerto" warmupText="2×3–5 técnico" effectiveText={volEff("5–8")} restText={volRest} videoUrl="https://youtu.be/op9kVnSso6Q" altName="Peso muerto trap bar" altVideoUrl="https://youtu.be/1ZXobu7JvvE" />
                  <ExerciseRow name="Face pull (polea)" warmupText="2×12 ligero" effectiveText={volEff("10–12")} restText={volRest} videoUrl="https://youtu.be/rep-qVOkqgk" altName="Pájaro con mancuernas" altVideoUrl="https://youtu.be/w_4H9Q3Du4k" />
                  <ExerciseRow name="Plancha" warmupText="2×20–30s" effectiveText={volEff("30–45s")} restText={volRest} videoUrl="https://youtu.be/pSHjTRCQxIw" altName="Pallof press" altVideoUrl="https://youtu.be/i2q1cR3gX3U" />
                  <ExerciseRow name="Crunch en polea" warmupText="2×12" effectiveText={volEff("10–12")} restText={volRest} videoUrl="https://youtu.be/9pV3v3xN3_8" altName="Crunch en suelo" altVideoUrl="https://youtu.be/Xyd_fa5zoEU" />
                </div>
              </div>

              {/* Día 4 */}
              <div className="mt-8">
                <h3 className="mb-3 text-xl font-semibold">Día 4 — Bíceps, Tríceps y Antebrazos (Volumen)</h3>
                <div className="grid gap-3">
                  <ExerciseRow name="Curl de bíceps con barra" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/kwG2ipFRgfo" altName="Curl en polea" altVideoUrl="https://youtu.be/zC3nLlEvin4" />
                  <ExerciseRow name="Curl martillo" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/TwD-YGVP4Bk" altName="Curl inclinado mancuernas" altVideoUrl="https://youtu.be/soxrZlIl35U" />
                  <ExerciseRow name="Curl concentrado" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/soxrZlIl35U" altName="Curl spider" altVideoUrl="https://youtu.be/0AUGkch3tzc" />
                  <ExerciseRow name="Extensión de tríceps en polea" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/2-LAMcpzODU" altName="Fondos en banco" altVideoUrl="https://youtu.be/0326dy_-CzM" />
                  <ExerciseRow name="Press francés con mancuernas" warmupText="2×8–10 ligero" effectiveText={volEff("6–10")} restText={volRest} videoUrl="https://youtu.be/4T9UQ4FBVXI" altName="Extensión por encima" altVideoUrl="https://youtu.be/T_6c7h9bqB0" />
                  <ExerciseRow name="Fondos en paralelas" warmupText="2×4–6 asistidos" effectiveText={volEff("4–8")} restText={volRest} videoUrl="https://youtu.be/2z8JmcrW-As" altName="Rompecráneos en banco" altVideoUrl="https://youtu.be/0326dy_-CzM" />
                  <ExerciseRow name="Curl de muñeca (barra)" warmupText="2×12 ligero" effectiveText={volEff("10–12")} restText={volRest} videoUrl="https://youtu.be/Og0-5n0m-uY" altName="Curl muñeca mancuernas" altVideoUrl="https://youtu.be/2X1Q11QO0eI" />
                  <ExerciseRow name="Curl inverso con barra Z" warmupText="2×10 ligero" effectiveText={volEff("8–10")} restText={volRest} videoUrl="https://youtu.be/0AUGkch3tzc" altName="Curl pronado con polea" altVideoUrl="https://youtu.be/8G6aQH5RyLw" />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CALCULADORAS */}
      <section id="calculadoras" className="border-t border-neutral-800 bg-neutral-950">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="text-2xl font-bold md:text-3xl">Calculadora</h2>
          <p className="mt-2 text-neutral-300">IMC y gasto energético diario (TDEE). Estimaciones orientativas.</p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card className="bg-neutral-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white"><Calculator className="h-5 w-5 text-fuchsia-500"/> IMC</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2 text-neutral-200">
                <div>
                  <label className="text-xs text-neutral-400">Altura (cm)</label>
                  <Input type="number" value={height} onChange={(e)=>setHeight(parseFloat(e.target.value)||0)} />
                </div>
                <div>
                  <label className="text-xs text-neutral-400">Peso (kg)</label>
                  <Input type="number" value={weight} onChange={(e)=>setWeight(parseFloat(e.target.value)||0)} />
                </div>
                <div className="sm:col-span-2 text-sm">
                  <div className="font-medium">IMC estimado: <span className="text-fuchsia-400">{bmi}</span></div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-neutral-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white"><Calculator className="h-5 w-5 text-amber-400"/> Calorías diarias (TDEE)</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2 text-neutral-200">
                <div>
                  <label className="text-xs text-neutral-400">Sexo</label>
                  <select className="w-full rounded-md border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm" value={sex} onChange={(e)=>setSex(e.target.value)}>
                    <option value="f">Femenino</option>
                    <option value="m">Masculino</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-neutral-400">Edad</label>
                  <Input type="number" value={age} onChange={(e)=>setAge(parseInt(e.target.value)||0)} />
                </div>
                <div>
                  <label className="text-xs text-neutral-400">Altura (cm)</label>
                  <Input type="number" value={height} onChange={(e)=>setHeight(parseFloat(e.target.value)||0)} />
                </div>
                <div>
                  <label className="text-xs text-neutral-400">Peso (kg)</label>
                  <Input type="number" value={weight} onChange={(e)=>setWeight(parseFloat(e.target.value)||0)} />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-neutral-400">Actividad</label>
                  <select className="w-full rounded-md border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm" value={activity} onChange={(e)=>setActivity(parseFloat(e.target.value))}>
                    <option value={1.2}>Sedentaria (1.2)</option>
                    <option value={1.375}>Ligera (1.375)</option>
                    <option value={1.55}>Moderada (1.55)</option>
                    <option value={1.725}>Alta (1.725)</option>
                  </select>
                </div>
                <div className="sm:col-span-2 text-sm">
                  <div className="font-medium">Mantenimiento estimado: <span className="text-amber-300">{tdee} kcal</span>/día</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* DIETA PERSONALIZADA */}
      <section id="dieta" className="border-t border-neutral-800 bg-neutral-950">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="text-2xl font-bold md:text-3xl">Dieta personalizada por calorías</h2>
          <p className="mt-2 text-neutral-300">Ajustada a tu TDEE y objetivo. Modifica tu peso/talla/actividad en la calculadora para recalcular.</p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <Card className="bg-neutral-900 md:col-span-1">
              <CardHeader>
                <CardTitle className="text-white">Objetivo y macros</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-neutral-200">
                <div>
                  <label className="text-xs text-neutral-400">Objetivo</label>
                  <select className="w-full rounded-md border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm" value={dietGoal} onChange={(e)=>setDietGoal(e.target.value)}>
                    <option value="deficit">Definición (déficit)</option>
                    <option value="mantenimiento">Mantenimiento</option>
                    <option value="superavit">Volumen (superávit)</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-neutral-800 p-3"><div className="text-xs text-neutral-400">Calorías</div><div className="text-amber-300 text-lg font-extrabold">{targetCalories} kcal</div></div>
                  <div className="rounded-lg bg-neutral-800 p-3"><div className="text-xs text-neutral-400">Proteínas</div><div className="font-semibold">{proteinG} g</div></div>
                  <div className="rounded-lg bg-neutral-800 p-3"><div className="text-xs text-neutral-400">Grasas</div><div className="font-semibold">{fatG} g</div></div>
                  <div className="rounded-lg bg-neutral-800 p-3"><div className="text-xs text-neutral-400">Carbohidratos</div><div className="font-semibold">{carbsG} g</div></div>
                </div>
                <p className="text-xs text-neutral-400">Proteína 1.8 g/kg · Grasa 0.8 g/kg · Carbos el resto.</p>
              </CardContent>
            </Card>

            <Card className="bg-neutral-900 md:col-span-2">
              <CardHeader>
                <CardTitle className="text-white">Menú ejemplo (porciones aproximadas)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-neutral-200">
                {meals.map((m, idx)=> (
                  <div key={idx} className="rounded-xl border border-neutral-800 p-3">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold text-white">{m.name}</div>
                      <div className="text-sm text-amber-300">~{m.kcal} kcal</div>
                    </div>
                    <ul className="mt-2 space-y-1 text-sm">
                      {m.items.map((it, i2)=> (
                        <li key={i2}>• {it.name} — <span className="text-neutral-300">{it.grams} g</span></li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className="text-xs text-neutral-400">Ajusta gramos al alza/baja según hambre y progreso. La precisión real depende de marcas y preparación.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CONVERSOR + FOTO + COMPARADOR DE EQUIVALENCIAS */}
      <section id="conversor" className="border-t border-neutral-800 bg-neutral-950">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="text-2xl font-bold md:text-3xl">Conversor de calorías</h2>
          <p className="mt-2 text-neutral-300">Busca un alimento, cambia gramos o sube una foto 📸. Nuevo: <span className="inline-flex items-center gap-1"><Shuffle className="h-4 w-4"/> Equivalencias</span></p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {/* Conversor manual + foto */}
            <Card className="bg-neutral-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white"><Utensils className="h-5 w-5 text-fuchsia-500"/> Selección</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-neutral-200">
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <Input value={foodQuery} onChange={(e)=>setFoodQuery(e.target.value)} placeholder="Ej. arroz, pollo, plátano..." />
                  <Button onClick={()=>fileRef.current?.click()} className="bg-neutral-800 text-white hover:bg-neutral-700">📸</Button>
                  <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handlePhoto} />
                </div>
                <div>
                  <label className="text-xs text-neutral-400">Cantidad (g)</label>
                  <Input type="number" value={grams} onChange={(e)=>setGrams(parseFloat(e.target.value)||0)} />
                </div>
                <div className="max-h-56 overflow-auto rounded border border-neutral-800">
                  {filteredFood.length===0 && (
                    <div className="p-3 text-sm text-neutral-400">Sin resultados. Prueba otra palabra.</div>
                  )}
                  {filteredFood.map((f, idx)=> (
                    <div key={idx} className="cursor-pointer border-b border-neutral-800 p-3 hover:bg-neutral-800" onClick={()=>setFoodQuery(f.name)}>
                      {f.name} <span className="text-xs text-neutral-400">({f.kcalPer100} kcal/100g)</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Resultado manual + foto */}
            <Card className="bg-neutral-900">
              <CardHeader>
                <CardTitle className="text-white">Resultado</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-neutral-200">
                {/* Manual */}
                {(() => {
                  const food = FOOD_DB.find((f)=> f.name.toLowerCase() === foodQuery.toLowerCase());
                  if (food) {
                    const factor = grams / 100;
                    const kcal = Math.round(food.kcalPer100 * factor);
                    const protein = (food.protein * factor).toFixed(1);
                    const carbs = (food.carbs * factor).toFixed(1);
                    const fat = (food.fat * factor).toFixed(1);
                    return (
                      <div className="space-y-2">
                        <p className="text-lg font-semibold text-white">{food.name}</p>
                        <p className="text-2xl font-extrabold text-amber-300">{kcal} kcal</p>
                        <div className="grid grid-cols-3 gap-3 text-sm">
                          <div className="rounded-xl bg-neutral-800 p-3"><div className="text-xs text-neutral-400">Proteínas</div><div className="font-semibold">{protein} g</div></div>
                          <div className="rounded-xl bg-neutral-800 p-3"><div className="text-xs text-neutral-400">Carbohidratos</div><div className="font-semibold">{carbs} g</div></div>
                          <div className="rounded-xl bg-neutral-800 p-3"><div className="text-xs text-neutral-400">Grasas</div><div className="font-semibold">{fat} g</div></div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                })()}

                {/* Foto */}
                {photoResult && (
                  <div className="space-y-2">
                    <p className="text-neutral-300">Foto cargada</p>
                    <div className="overflow-hidden rounded-xl border border-neutral-800">
                      <img src={photoResult.preview} alt="Plato" className="h-auto w-full"/>
                    </div>
                    <p className="text-2xl font-extrabold text-amber-300">{photoResult.kcal} kcal (estimado)</p>
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div className="rounded-xl bg-neutral-800 p-3"><div className="text-xs text-neutral-400">Proteínas</div><div className="font-semibold">{photoResult.p} g</div></div>
                      <div className="rounded-xl bg-neutral-800 p-3"><div className="text-xs text-neutral-400">Carbohidratos</div><div className="font-semibold">{photoResult.c} g</div></div>
                      <div className="rounded-xl bg-neutral-800 p-3"><div className="text-xs text-neutral-400">Grasas</div><div className="font-semibold">{photoResult.f} g</div></div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Comparador de equivalencias (kcal) */}
          <div className="mt-6 grid gap-6">
            <Card className="bg-neutral-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white"><Shuffle className="h-5 w-5 text-amber-400"/> Equivalencias entre alimentos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-neutral-200">
                {/* Selector de modo */}
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <button onClick={()=>setUseDietEq(true)} className={`rounded px-3 py-1 ${useDietEq?"bg-amber-500 text-black":"bg-neutral-800 text-neutral-300"}`}>Desde la dieta</button>
                  <button onClick={()=>setUseDietEq(false)} className={`rounded px-3 py-1 ${!useDietEq?"bg-amber-500 text-black":"bg-neutral-800 text-neutral-300"}`}>Manual</button>
                </div>

                {/* MODO DIETA: usa lo que sale en el menú */}
                {useDietEq && (
                  <div className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div>
                        <label className="text-xs text-neutral-400">Comida</label>
                        <select className="w-full rounded-md border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm" value={mealIdx} onChange={(e)=>setMealIdx(parseInt(e.target.value))}>
                          {meals.map((m, i)=> (<option key={i} value={i}>{m.name} (~{m.kcal} kcal)</option>))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-neutral-400">Alimento A</label>
                        <select className="w-full rounded-md border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm" value={dietAIdx} onChange={(e)=>setDietAIdx(parseInt(e.target.value))}>
                          {meals[Math.min(mealIdx, meals.length-1)]?.items.map((it, i)=> (<option key={i} value={i}>{it.name} ({it.grams} g)</option>))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-neutral-400">Alimento B</label>
                        <select className="w-full rounded-md border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm" value={dietBIdx} onChange={(e)=>setDietBIdx(parseInt(e.target.value))}>
                          {meals[Math.min(mealIdx, meals.length-1)]?.items.map((it, i)=> (<option key={i} value={i}>{it.name}</option>))}
                        </select>
                      </div>
                    </div>

                    {dietCmpRes && (
                      <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 text-sm text-neutral-300">
                        <div className="font-semibold text-white">Según tu menú:</div>
                        <div className="mt-1">{dietCmpRes.gramsA} g de <b>{dietCmpRes.labelA}</b> ≈ <span className="text-amber-300 font-bold">{dietCmpRes.gramsB} g</span> de <b>{dietCmpRes.labelB}</b> en calorías.</div>
                        <div className="mt-2 grid gap-2 sm:grid-cols-2">
                          <div className="rounded-lg bg-neutral-800 p-3">
                            <div className="text-xs text-neutral-400">Alimento A (~{dietCmpRes.kcalA} kcal)</div>
                            <div>Proteínas: <b>{dietCmpRes.pA} g</b></div>
                            <div>Carbohidratos: <b>{dietCmpRes.cA} g</b></div>
                            <div>Grasas: <b>{dietCmpRes.fA} g</b></div>
                          </div>
                          <div className="rounded-lg bg-neutral-800 p-3">
                            <div className="text-xs text-neutral-400">Alimento B (~{dietCmpRes.kcalB} kcal)</div>
                            <div>Proteínas: <b>{dietCmpRes.pB} g</b></div>
                            <div>Carbohidratos: <b>{dietCmpRes.cB} g</b></div>
                            <div>Grasas: <b>{dietCmpRes.fB} g</b></div>
                          </div>
                        </div>
                        <p className="mt-2 text-xs text-neutral-400">Usando los gramos sugeridos en tu dieta para A, igualamos calorías en B.</p>
                      </div>
                    )}
                  </div>
                )}

                {/* MODO MANUAL: como antes */}
                {!useDietEq && (
                  <div className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div>
                        <label className="text-xs text-neutral-400">Alimento A</label>
                        <select className="w-full rounded-md border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm" value={cmpA} onChange={(e)=>setCmpA(e.target.value)}>
                          {FOOD_DB.map((f)=>(<option key={f.name} value={f.name}>{f.name}</option>))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-neutral-400">Cantidad A (g)</label>
                        <Input type="number" value={cmpGramsA} onChange={(e)=>setCmpGramsA(parseFloat(e.target.value)||0)} />
                      </div>
                      <div>
                        <label className="text-xs text-neutral-400">Alimento B</label>
                        <select className="w-full rounded-md border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm" value={cmpB} onChange={(e)=>setCmpB(e.target.value)}>
                          {FOOD_DB.map((f)=>(<option key={f.name} value={f.name}>{f.name}</option>))}
                        </select>
                      </div>
                    </div>

                    {cmpRes && (
                      <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 text-sm text-neutral-300">
                        <div className="font-semibold text-white">Ejemplo:</div>
                        <div className="mt-1">{cmpRes.gramsA} g de <b>{cmpRes.labelA}</b> ≈ <span className="text-amber-300 font-bold">{cmpRes.gramsB} g</span> de <b>{cmpRes.labelB}</b> en calorías.</div>
                        <div className="mt-2 grid gap-2 sm:grid-cols-2">
                          <div className="rounded-lg bg-neutral-800 p-3">
                            <div className="text-xs text-neutral-400">Alimento A (~{cmpRes.kcalA} kcal)</div>
                            <div>Proteínas: <b>{cmpRes.pA} g</b></div>
                            <div>Carbohidratos: <b>{cmpRes.cA} g</b></div>
                            <div>Grasas: <b>{cmpRes.fA} g</b></div>
                          </div>
                          <div className="rounded-lg bg-neutral-800 p-3">
                            <div className="text-xs text-neutral-400">Alimento B (~{cmpRes.kcalB} kcal)</div>
                            <div>Proteínas: <b>{cmpRes.pB} g</b></div>
                            <div>Carbohidratos: <b>{cmpRes.cB} g</b></div>
                            <div>Grasas: <b>{cmpRes.fB} g</b></div>
                          </div>
                        </div>
                        <p className="mt-2 text-xs text-neutral-400">La equivalencia se basa en calorías totales. Los macros pueden variar entre alimentos.</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FOOTER minimal */}
      <footer className="border-t border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-neutral-500">
          Hecho para mí. Sin precios, sin contacto. Responsive para móvil.
        </div>
      </footer>
    </div>
  );
}
