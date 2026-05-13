# 🌸 Pregnancy & Cycle App — Product Specifications

> App de seguimiento de embarazo y ciclo menstrual con mecánicas de gamificación, compañero virtual y contenido de bienestar personalizado. Inspirado en Musa Pregnancy.

---

## 1. Visión General

| Campo | Detalle |
|---|---|
| **Nombre tentativo** | (a definir) — ej. *Luna*, *Bloom*, *Nova* |
| **Plataformas** | iOS + Android (React Native recomendado) |
| **Modelo de negocio** | Freemium — funciones básicas gratis, premium por suscripción |
| **Público objetivo** | Mujeres en edad fértil: seguimiento de ciclo y/o embarazo |
| **Tono / Personalidad** | Cálido, empoderador, lúdico, científicamente fundamentado |

---

## 2. Modos de la App

La app tiene **dos modos principales** que el usuario puede alternar:

### 2.1 Modo Ciclo
Para usuarias que quieren hacer seguimiento de su ciclo menstrual.

### 2.2 Modo Embarazo
Para usuarias que están embarazadas. Es el foco principal de estas specs.

---

## 3. Onboarding

### Flujo de pantallas

1. **Splash / Bienvenida** — animación del mascota/compañero
2. **¿En qué modo empezás?** — "Seguir mi ciclo" / "Estoy embarazada"
3. **Datos básicos** (si eligió Embarazo):
   - Fecha de última menstruación (FUM) o fecha probable de parto (FPP)
   - Nombre (opcional)
   - Nombre que le darán al bebé (opcional)
4. **Personalización del compañero virtual** — elegir tipo/color/nombre del mascota
5. **Notificaciones** — activar recordatorios diarios
6. **Pantalla de bienvenida personalizada**

### Datos requeridos mínimos
- FUM **o** FPP (para calcular semana de gestación)
- Nombre de usuario (para personalización)

---

## 4. Funcionalidades — Modo Embarazo

### 4.1 Dashboard / Home

- **Semana actual de gestación** — grande, prominente (ej. "Semana 24")
- **Cuenta regresiva** — días restantes hasta la FPP
- **Comparación de tamaño del bebé** — ej. "Tu bebé mide como un choclo 🌽" (con ilustración)
- **Card de tip del día** — consejo personalizado según la semana
- **Estado del mascota** — nivel de felicidad/energía, interacción diaria
- **Quick actions**: Registrar síntoma / Ver meditación / Diario

---

### 4.2 Tracker Semana a Semana

Para cada una de las **40 semanas**:

#### Contenido por semana
| Sección | Descripción |
|---|---|
| **Desarrollo del bebé** | Qué órganos/capacidades se desarrollan esa semana |
| **Tamaño comparativo** | Fruta/objeto cotidiano + ilustración |
| **Cuerpo de la mamá** | Qué cambios físicos esperar |
| **Síntomas comunes** | Lista de síntomas típicos de esa semana |
| **Tips de nutrición** | Alimentos recomendados / a evitar |
| **Tips de ejercicio** | Actividad física adecuada para la semana |
| **Emociones** | Qué sentir es normal emocionalmente |
| **Meditación de la semana** | Audio guiado (≈ 5-10 min) |
| **Checklist médico** | Turnos, estudios o vacunas recomendadas en ese período |

#### Navegación
- Scroll vertical con secciones colapsables
- Barra de progreso visual de las 40 semanas
- Posibilidad de ver semanas pasadas (historial) y próximas (preview)

---

### 4.3 Registro de Síntomas

El usuario puede registrar diariamente:

**Síntomas físicos**
- Náuseas / Vómitos
- Acidez
- Fatiga
- Dolor de cabeza
- Hinchazón
- Dolores de espalda / pelvis
- Movimientos del bebé (a partir de semana 18)
- Contracciones (a partir de semana 30)
- Sangrado (flag como urgente)

**Estado emocional / mood**
- Escala visual de humor (5 niveles con emojis o iconos)
- Tags: ansiosa, feliz, irritable, cansada, emocionada, nostálgica, conectada

**Métricas de salud (opcionales)**
- Peso
- Presión arterial
- Glucemia (para usuarias con diabetes gestacional)
- Horas de sueño
- Vasos de agua

**Notas libres**
- Campo de texto libre / diario del día

#### Visualización
- Gráficos de evolución (peso, humor, síntomas frecuentes)
- Calendario mensual con iconos de síntomas registrados
- Exportar reporte PDF para el médico

---

### 4.4 Compañero Virtual (Mascota)

Mecánica de gamificación central de la app.

#### Concepto
- Un compañero animado (dragón, hada, animal místico — a definir con diseño)
- Evoluciona y "crece" junto con el embarazo
- Tiene estados emocionales visibles: feliz, triste, dormido, emocionado

#### Interacciones
- **Check-in diario** — abrir la app y registrar cómo te sentís "alimenta" al mascota
- **Completar meditaciones** — sube el nivel de energía del mascota
- **Registrar síntomas** — mantiene al mascota "informado"
- **Rachas (streaks)** — días consecutivos de check-in

#### Progresión
- El mascota tiene **niveles** que avanzan por trimestres (nivel 1-3) y semanas
- Desbloquea **skins / accesorios** al completar logros
- Animaciones especiales en hitos importantes (semana 12, 20, 28, 36, 40)

#### Estados
| Estado | Trigger |
|---|---|
| Feliz | Check-in hecho hoy |
| Dormido | No se abrió la app en >24hs |
| Emocionado | Hito de semana importante |
| Mimoso | Streak de 7+ días |
| Preocupado | Síntoma grave registrado |

---

### 4.5 Meditaciones y Mindfulness

- Biblioteca de **audios guiados** organizados por:
  - Trimestre
  - Objetivo (dormir mejor, reducir ansiedad, conectar con el bebé, preparar el parto)
  - Duración (2 min, 5 min, 10 min)
- **Meditación del día** — sugerida según la semana de gestación
- Ejercicios de **respiración** (breathwork) con animación visual de guía
- Afirmaciones positivas diarias (texto + narración de voz)
- Modo "Conectar con el bebé" — meditaciones específicas para hablarle al bebé

---

### 4.6 Plan de Bienestar

Recomendaciones personalizadas según la semana:

**Nutrición**
- Alimentos que sumar / evitar por trimestre
- Recetas simples y seguras para embarazadas
- Lista de nutrientes clave por semana (ácido fólico, hierro, calcio, DHA)

**Ejercicio**
- Rutinas adaptadas por trimestre (yoga prenatal, caminatas, kegel)
- Videos o GIFs ilustrativos
- Alertas de ejercicios a evitar

**Sueño**
- Tips de posición para dormir según semana
- Rutina de relajación nocturna

---

### 4.7 Checklist y Preparación

**Por trimestre:**
- Primer trimestre: turnos médicos, análisis, ecografía semana 12
- Segundo trimestre: ecografía morfológica, curva de glucosa, clases de preparto
- Tercer trimestre: bolso del hospital, plan de parto, instalación de sillita

**Bolso del hospital** — checklist interactivo personalizable con tachado

**Plan de parto** — template guiado para llenar preferencias del parto

---

### 4.8 Diario del Embarazo

- Entrada diaria tipo journal con texto libre
- Posibilidad de agregar fotos (selfies de la panza, ecografías)
- Etiquetas automáticas por semana
- **Línea de tiempo visual** — ver la evolución semana a semana con fotos
- Exportar como álbum/PDF al finalizar el embarazo

---

### 4.9 Hitos y Logros (Gamificación)

#### Hitos automáticos
| Semana | Hito |
|---|---|
| 4 | Confirmación embarazo |
| 8 | Primer latido visible en eco |
| 12 | Fin del primer trimestre |
| 16 | Posible conocer el sexo |
| 20 | Mitad del embarazo 🎉 |
| 24 | Viabilidad fetal |
| 28 | Tercer trimestre |
| 36 | Bebé a término temprano |
| 40 | ¡Fecha probable de parto! |

#### Logros desbloqueables
- 🔥 "Constante" — 7 días seguidos de check-in
- 🧘 "Zen total" — 10 meditaciones completadas
- 📓 "Escritora" — 20 entradas de diario
- 💪 "En movimiento" — 5 rutinas de ejercicio registradas
- 🥗 "Nutrición consciente" — revisó los tips nutricionales 15 días

---

## 5. Funcionalidades — Modo Ciclo

*(Funcionalidades secundarias para esta versión, pueden desarrollarse en v2)*

- Registro de inicio/fin de período
- Predicción del próximo período
- Ventana de fertilidad y ovulación
- Registro de síntomas de ciclo (SPM, dolor, flujo)
- "Hormonscope" diario — tip según fase del ciclo (menstrual, folicular, ovulatoria, lútea)
- Cycle syncing tips (qué comer, ejercitar, priorizar según fase)

---

## 6. Notificaciones Push

| Tipo | Frecuencia | Ejemplo |
|---|---|---|
| Check-in diario | 1x/día (hora configurable) | "¿Cómo se sienten hoy vos y el bebé? 🌸" |
| Hito semanal | Cada lunes (o día de semana) | "¡Entraste a la semana 20! Tu bebé ya pesa 300g 🎉" |
| Recordatorio meditación | 1x/día (configurable) | "Tu meditación de hoy está lista 🧘" |
| Checklist médico | Según semana | "Esta semana: ecografía morfológica. ¿La agendaste?" |
| Tip nutricional | 3x/semana | "Esta semana el hierro es clave. Tips para absorberlo mejor 👇" |
| Estado del mascota | Si no hay check-in en 48hs | "Tu dragoncito te extraña... 🐉" |

---

## 7. Arquitectura de la App

### Stack Recomendado

| Capa | Tecnología |
|---|---|
| **Frontend mobile** | React Native + Expo |
| **Navegación** | React Navigation v6 |
| **Estado global** | Zustand o Redux Toolkit |
| **Backend / BaaS** | Supabase (auth + DB + storage) o Firebase |
| **Base de datos** | PostgreSQL (via Supabase) |
| **Audio (meditaciones)** | expo-av |
| **Notificaciones** | Expo Notifications |
| **Animaciones** | Reanimated 3 + Lottie |
| **Storage local** | MMKV o AsyncStorage |
| **Analytics** | PostHog o Mixpanel |

### Alternativa full-local (offline first)
- SQLite local con sincronización opcional a Supabase
- Útil para privacidad y uso sin conexión

---

## 8. Estructura de Base de Datos

### Tablas principales

```sql
users
  id, email, name, created_at, subscription_tier

profiles
  id, user_id, mode (cycle|pregnancy), pregnancy_start_date, edd (expected_delivery_date), baby_name, partner_name

companion
  id, user_id, name, type, level, xp, skin_id, streak_days, last_checkin_at

daily_logs
  id, user_id, date, mood (1-5), energy (1-5), notes, symptoms (jsonb), metrics (jsonb)

symptoms
  id, user_id, date, type, severity (1-3), notes

journal_entries
  id, user_id, date, week_of_pregnancy, content, photos (array), tags

meditations
  id, title, description, duration_seconds, trimester, category, audio_url, thumbnail_url

user_meditations
  id, user_id, meditation_id, completed_at, rating

week_content
  week_number, baby_size_fruit, baby_size_cm, baby_weight_g, development_summary, body_changes, common_symptoms (array), nutrition_tips, exercise_tips, emotional_tips, checklist_items (array)

achievements
  id, key, title, description, icon, xp_reward

user_achievements
  id, user_id, achievement_id, unlocked_at

checklist_items
  id, user_id, week, title, completed, completed_at
```

---

## 9. Pantallas / Navegación

### Bottom Tab Navigation
1. **Home** (Dashboard)
2. **Semanas** (Tracker semana a semana)
3. **Bienestar** (Meditaciones + Tips)
4. **Diario** (Journal + Fotos)
5. **Perfil** (Configuración + Logros)

### Stack de pantallas por tab

```
Home
  ├── HomeScreen
  ├── SymptomsLogger
  ├── DailyCheckin
  └── CompanionDetail

Semanas
  ├── WeekList (todas las semanas, con progreso)
  └── WeekDetail (contenido de la semana)
      └── MeditationPlayer

Bienestar
  ├── WellnessHome
  ├── MeditationLibrary
  ├── MeditationPlayer
  ├── NutritionGuide
  └── ExerciseGuide

Diario
  ├── JournalList
  ├── JournalEntry (crear/editar)
  ├── PhotoTimeline
  └── ExportDiary

Perfil
  ├── ProfileScreen
  ├── Achievements
  ├── Settings
  ├── NotificationSettings
  └── SubscriptionScreen
```

---

## 10. Modelo de Negocio / Monetización

### Plan Gratuito
- Seguimiento semanal básico (sin contenido detallado)
- 3 meditaciones desbloqueadas
- Registro de síntomas (sin gráficos)
- Compañero virtual nivel 1
- Diario (sin fotos, sin export)

### Plan Premium (suscripción mensual/anual)
- Todo el contenido semana a semana completo
- Biblioteca completa de meditaciones
- Gráficos y estadísticas de síntomas
- Exportar reporte PDF para el médico
- Exportar diario como álbum
- Compañero sin restricciones + todos los skins
- Sin anuncios

### Precios sugeridos (referencia mercado)
- Mensual: USD 4.99 / mes
- Anual: USD 29.99 / año (~USD 2.50/mes)
- One-time (lifetime): USD 59.99

---

## 11. Diseño Visual / UX

### Paleta de colores
- Principal: durazno suave / rosa empolvado / lila claro
- Acento: coral vibrante
- Fondo: crema cálido o blanco suave
- Dark mode: opcional en v2

### Tipografía
- Display: fuente redondeada y amigable (ej. Nunito, Poppins, o custom)
- Body: legible y limpia

### Estilo ilustrativo
- Ilustraciones de personajes tiernas, no hiperrealistas
- Comparaciones de tamaño del bebé con estilo "kawaii" / flat design
- Mascota con expresiones animadas (Lottie)

### Principios UX
- Onboarding en máx. 4 pasos
- Cada pantalla: una acción principal clara
- Feedback háptico en interacciones con el mascota
- Accesibilidad: soporte para VoiceOver / TalkBack (texto alternativo en ilustraciones)

---

## 12. Contenido a Preparar Antes de Lanzar

| Contenido | Cantidad |
|---|---|
| Textos semana a semana | 40 semanas × 8 secciones = 320 bloques |
| Meditaciones (audio) | Mínimo 20 audios (≥ 5 por trimestre) |
| Ilustraciones de bebé por semana | 40 |
| Comparaciones de tamaño (frutas/objetos) | 40 |
| Tips de nutrición | ≥ 80 (2/semana) |
| Tips de ejercicio | ≥ 40 (1/semana) |
| Logros / badges | 15–20 |
| Skins del mascota | 5–8 para v1 |

---

## 13. MVP — Alcance v1.0

Para el lanzamiento inicial, priorizar:

### ✅ Incluir en v1
- Onboarding completo (modo embarazo)
- Dashboard con semana actual y tip del día
- Contenido semana a semana (texto, no necesariamente audio)
- Registro de síntomas y mood diario
- Compañero virtual con check-in diario y streaks
- 5 meditaciones básicas
- Diario de texto (sin fotos)
- Notificaciones básicas (check-in + hito semanal)
- Perfil + configuración

### ⏳ Diferir a v2
- Modo ciclo completo
- Fotos en el diario + timeline
- Export PDF
- Skins adicionales del mascota
- Análisis de síntomas con gráficos avanzados
- Integración con Apple Health / Google Fit
- Partner mode (vista para la pareja)

---

## 14. Consideraciones Legales / Médicas

- Disclaimer visible en toda la app: *"Esta aplicación no reemplaza el consejo médico profesional. Consultá siempre con tu obstetra."*
- No registrar datos sensibles de salud sin consentimiento explícito
- Cumplimiento de GDPR (usuarios europeos) y CCPA (usuarios de California)
- Opción de eliminar cuenta y todos los datos
- No usar datos de salud para publicidad
- En caso de síntomas de alerta (sangrado, contracciones prematuras), mostrar mensaje de emergencia con indicación de consultar al médico

---

## 15. KPIs de Éxito

| Métrica | Objetivo a 3 meses |
|---|---|
| Retención D7 | > 40% |
| Retención D30 | > 20% |
| DAU / MAU ratio | > 25% |
| Conversión free → premium | > 5% |
| Streak promedio | > 5 días |
| Rating App Store / Play Store | ≥ 4.5 ⭐ |
| Meditaciones completadas/usuario/semana | > 2 |

---

*Documento generado para uso interno de desarrollo — v1.0 — Mayo 2026*
