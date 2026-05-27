import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export default function WaterProjectDashboard() {
  const scarcityData = [
    { name: 'Baja', value: 24.4 },
    { name: 'Moderada', value: 72.0 },
    { name: 'Alta', value: 3.6 },
  ];

  const sectorData = [
    { name: 'Agrícola', value: 99.4 },
    { name: 'Industrial', value: 0.6 },
    { name: 'Doméstico', value: 0 },
  ];

  const yearlyData = [
    { year: 2000, value: 282 },
    { year: 2004, value: 281 },
    { year: 2008, value: 282 },
    { year: 2012, value: 283 },
    { year: 2016, value: 282 },
    { year: 2020, value: 283 },
    { year: 2024, value: 283 },
  ];

  const rainfallData = [
    { category: 'Baja precipitación', value: 38.9 },
    { category: 'Alta precipitación', value: 28.7 },
  ];

  const topCountriesData = [
    { country: 'India', value: 742 },
    { country: 'China', value: 701 },
    { country: 'Brasil', value: 688 },
    { country: 'Estados Unidos', value: 654 },
    { country: 'Rusia', value: 611 },
  ];

  const groundwaterData = [
    { level: 'Consumo alto + agotamiento alto', value: 8.8 },
    { level: 'Otros casos', value: 91.2 },
  ];

  const COLORS = ['#22d3ee', '#3b82f6', '#0f172a'];

  const stats = [
    { title: 'Consumo promedio', value: '501.22', subtitle: 'mil millones m³' },
    { title: 'Escasez moderada', value: '72%', subtitle: 'de la muestra' },
    { title: 'Uso agrícola', value: '99.4%', subtitle: 'sector predominante' },
    { title: 'Agotamiento alto', value: '8.8%', subtitle: 'casos simultáneos' },
  ];

  const questions = [
    {
      title: '¿Existe relación entre el consumo total de agua y la escasez hídrica?',
      result: 'P(Escasez alta | Consumo alto) = 4.19%',
      description:
        'Aunque la probabilidad no es extremadamente elevada, sí existe una relación observable entre altos niveles de consumo y escenarios de presión hídrica.',
    },
    {
      title: '¿Qué sector presenta mayor participación en el consumo de agua?',
      result: 'Sector agrícola: 99.4%',
      description:
        'El sector agrícola representa el principal consumidor de agua dentro de la base analizada.',
    },
    {
      title: '¿Existe tendencia en el consumo per cápita?',
      result: 'Comportamiento estable entre 2000 y 2024',
      description:
        'El consumo individual mantiene niveles relativamente constantes a lo largo del tiempo.',
    },
    {
      title: '¿Cómo influye la precipitación anual?',
      result: 'Mayor consumo en regiones con baja precipitación',
      description:
        'Las regiones con menor precipitación presentan probabilidades más altas de registrar consumos elevados de agua.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <section className="relative px-8 py-24 border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent" />

        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-block px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-200 text-sm mb-6">
            Proyecto de Investigación Formativa · PIF
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Análisis Global
            <span className="block text-cyan-300">del Consumo de Agua</span>
          </h1>

          <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Análisis estadístico y probabilístico del consumo global de agua y su relación con la escasez hídrica y el desarrollo sostenible.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm text-slate-400">
            <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
              Juan Esteban Santana Obando
            </div>
            <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
              William Emir Mercado Salas
            </div>
            <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
              Probabilidad MI-V-12169
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl hover:scale-105 transition-transform duration-300"
            >
              <div className="text-slate-400 text-sm mb-3">{stat.title}</div>
              <div className="text-4xl font-black text-cyan-300 mb-2">
                {stat.value}
              </div>
              <div className="text-slate-500 text-sm">{stat.subtitle}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 py-10">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-cyan-300">
              Introducción
            </h2>

            <p className="text-slate-300 leading-relaxed mb-4">
              El agua representa uno de los recursos naturales más importantes para el desarrollo de la vida, la economía y los ecosistemas.
            </p>

            <p className="text-slate-300 leading-relaxed">
              Este proyecto analiza patrones estadísticos y probabilísticos relacionados con el consumo global de agua, utilizando una base de datos internacional con 500 registros entre los años 2000 y 2024.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-400/20 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-cyan-300">
              Objetivos
            </h2>

            <ul className="space-y-4 text-slate-300">
              <li>• Analizar probabilísticamente el consumo global de agua.</li>
              <li>• Identificar relaciones con la escasez hídrica.</li>
              <li>• Evaluar el impacto sectorial del consumo.</li>
              <li>• Relacionar sostenibilidad y gestión hídrica.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 py-20">
        <div className="mb-16">
          <h2 className="text-4xl font-black text-cyan-300 mb-4">
            Visualización Estadística
          </h2>
          <p className="text-slate-400 text-lg">
            Gráficos construidos a partir de los resultados obtenidos en el análisis probabilístico.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-white">
              Nivel de escasez hídrica
            </h3>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scarcityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                    {scarcityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-white">
              Participación sectorial del consumo
            </h3>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sectorData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={110}
                    label
                  >
                    {sectorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-white">
              Consumo per cápita por año
            </h3>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={yearlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="year" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#22d3ee"
                    strokeWidth={4}
                    dot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-white">
              Precipitación vs consumo alto
            </h3>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rainfallData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="category" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-white">
              Países con mayor consumo de agua
            </h3>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topCountriesData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis type="number" stroke="#94a3b8" />
                  <YAxis
                    dataKey="country"
                    type="category"
                    stroke="#94a3b8"
                    width={110}
                  />
                  <Tooltip />
                  <Bar
                    dataKey="value"
                    fill="#22d3ee"
                    radius={[0, 10, 10, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-white">
              Riesgo de agotamiento subterráneo
            </h3>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={groundwaterData}
                    dataKey="value"
                    nameKey="level"
                    outerRadius={110}
                    label
                  >
                    <Cell fill="#ef4444" />
                    <Cell fill="#1e293b" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-4xl font-black text-cyan-300 mb-4">
            Preguntas de Investigación
          </h2>
          <p className="text-slate-400 text-lg">
            Resultados probabilísticos y estadísticos obtenidos a partir de la base de datos.
          </p>
        </div>

        <div className="grid gap-8">
          {questions.map((question, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400/40 transition-colors"
            >
              <h3 className="text-2xl font-bold mb-4 text-white">
                {question.title}
              </h3>

              <div className="inline-block px-4 py-2 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-200 font-semibold mb-5">
                {question.result}
              </div>

              <p className="text-slate-300 leading-relaxed">
                {question.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 py-10">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">
          <h2 className="text-4xl font-black text-cyan-300 mb-8">
            Conclusiones
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800">
              <h3 className="text-xl font-bold mb-3">Uso agrícola dominante</h3>
              <p className="text-slate-400">
                El sector agrícola representa el principal consumidor de agua dentro de la muestra analizada.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800">
              <h3 className="text-xl font-bold mb-3">Presión hídrica</h3>
              <p className="text-slate-400">
                Los altos niveles de consumo presentan relación con mayores probabilidades de escasez hídrica.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800">
              <h3 className="text-xl font-bold mb-3">Impacto climático</h3>
              <p className="text-slate-400">
                Las regiones con baja precipitación muestran consumos elevados de agua.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800">
              <h3 className="text-xl font-bold mb-3">Sostenibilidad</h3>
              <p className="text-slate-400">
                El proyecto fortalece la interpretación probabilística aplicada a problemas ambientales reales.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 mt-20">
        <div className="max-w-6xl mx-auto px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <div className="font-bold text-cyan-300">
              PIF · Consumo Global de Agua
            </div>
            <div className="text-slate-500 text-sm">
              Institución Universitaria Politécnico Grancolombiano
            </div>
          </div>

          <div className="text-slate-500 text-sm">
            Desarrollo sostenible · ODS 6 · ODS 13
          </div>
        </div>
      </footer>
    </div>
  );
}
