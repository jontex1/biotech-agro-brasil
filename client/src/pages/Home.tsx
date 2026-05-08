import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Leaf, Zap, Droplets, Sprout, TrendingUp, Shield, Microscope, Globe } from 'lucide-react';

/**
 * Design: Modernismo Científico com Toque Agrário
 * Cores: Verde profundo (#1B5E20) + Azul científico (#0D47A1) + Tons de terra
 * Tipografia: Playfair Display (títulos) + Poppins (subtítulos) + Inter (corpo)
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8" style={{ color: '#1B5E20' }} />
            <h1 className="text-2xl font-bold" style={{ color: '#0D47A1' }}>BioAgro Brasil</h1>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#beneficios" className="text-gray-700 hover:text-blue-900 transition">Benefícios</a>
            <a href="#culturas" className="text-gray-700 hover:text-blue-900 transition">Culturas</a>
            <a href="#impacto" className="text-gray-700 hover:text-blue-900 transition">Impacto</a>
            <a href="#desafios" className="text-gray-700 hover:text-blue-900 transition">Desafios</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-green-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-6xl font-bold leading-tight" style={{ color: '#0D47A1' }}>
                Biotecnologia para um Agro Mais Forte
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Conheça como a inovação genética está transformando a agricultura brasileira, aumentando produtividade e sustentabilidade em cada colheita.
              </p>
              <div className="flex gap-4 pt-4">
                <Button className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold">
                  Saiba Mais
                </Button>
                <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50 px-8 py-3 rounded-lg font-semibold">
                  Explore
                </Button>
              </div>
            </div>
            <div className="relative h-96 md:h-full rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663370373784/bxTKWB7TKZSeqPmzy668yt/hero-biotech-TZmQXk3t9oNSD6uYpufunC.webp"
                alt="Biotecnologia no campo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold" style={{ color: '#0D47A1' }}>92%</div>
              <p className="text-gray-600">Soja Transgênica</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold" style={{ color: '#1B5E20' }}>90%</div>
              <p className="text-gray-600">Milho Transgênico</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold" style={{ color: '#0D47A1' }}>R$ 5B</div>
              <p className="text-gray-600">Mercado Bioinsumos</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold" style={{ color: '#1B5E20' }}>US$ 53B</div>
              <p className="text-gray-600">Potencial 20 Anos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section id="beneficios" className="py-20 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4 text-center" style={{ color: '#0D47A1' }}>
            Benefícios da Biotecnologia
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            A biotecnologia agrícola oferece soluções inovadoras para os principais desafios do agronegócio brasileiro.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, title: 'Produtividade', desc: 'Aumento significativo de colheitas e rendimento por hectare' },
              { icon: Shield, title: 'Resistência', desc: 'Plantas resistentes a pragas, doenças e estresses climáticos' },
              { icon: Droplets, title: 'Eficiência Hídrica', desc: 'Melhor aproveitamento de água e redução de desperdícios' },
              { icon: Leaf, title: 'Sustentabilidade', desc: 'Redução de defensivos químicos e impacto ambiental' },
              { icon: Sprout, title: 'Nutrição', desc: 'Alimentos mais nutritivos e seguros para consumo' },
              { icon: Zap, title: 'Inovação', desc: 'Tecnologias de ponta em edição gênica e marcadores moleculares' },
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border border-gray-200 hover:shadow-lg transition">
                <item.icon className="w-12 h-12 mb-4" style={{ color: '#0D47A1' }} />
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#1B5E20' }}>{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Culturas */}
      <section id="culturas" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4 text-center" style={{ color: '#0D47A1' }}>
            Principais Culturas Transgênicas
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            O Brasil lidera a adoção de biotecnologia nas principais culturas agrícolas.
          </p>

          <div className="relative h-96 md:h-96 rounded-lg overflow-hidden shadow-2xl mb-12">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663370373784/bxTKWB7TKZSeqPmzy668yt/soja-milho-algodao-cWT776R6gj4bsP774TE9tM.webp"
              alt="Principais culturas transgênicas"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'SOJA',
                scientific: 'Glycine max',
                adoption: '92%',
                benefits: 'Fonte de proteína e óleo vegetal. Resistência a pragas e herbicidas.',
                color: '#1B5E20'
              },
              {
                name: 'MILHO',
                scientific: 'Zea mays',
                adoption: '90%',
                benefits: 'Fonte de energia e nutrientes. Produção de ração e biocombustíveis.',
                color: '#0D47A1'
              },
              {
                name: 'ALGODÃO',
                scientific: 'Gossypium hirsutum',
                adoption: '47%',
                benefits: 'Fibra natural de qualidade. Redução significativa de inseticidas.',
                color: '#8B7355'
              },
            ].map((crop, idx) => (
              <Card key={idx} className="p-6 border-2 hover:shadow-lg transition" style={{ borderColor: crop.color }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold" style={{ color: crop.color }}>{crop.name}</h3>
                  <span className="text-3xl font-bold" style={{ color: crop.color }}>{crop.adoption}</span>
                </div>
                <p className="text-sm text-gray-500 mb-3 italic">{crop.scientific}</p>
                <p className="text-gray-700">{crop.benefits}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impacto */}
      <section id="impacto" className="py-20 bg-gradient-to-l from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:h-full rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663370373784/bxTKWB7TKZSeqPmzy668yt/sustainable-farming-5LYAUbbhKkhPjQWDyTYdtd.webp"
                alt="Agricultura sustentável"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold" style={{ color: '#0D47A1' }}>
                Impacto Ambiental Positivo
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                A biotecnologia reduz significativamente o uso de defensivos químicos, preserva o solo e a água, e diminui a emissão de carbono na agricultura.
              </p>
              <ul className="space-y-3">
                {[
                  'Redução de 30-40% no uso de inseticidas',
                  'Melhor conservação do solo e da água',
                  'Menor pegada de carbono por tonelada produzida',
                  'Preservação da biodiversidade agrícola',
                  'Segurança alimentar global',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <Leaf className="w-5 h-5" style={{ color: '#1B5E20' }} />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Desafios */}
      <section id="desafios" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4 text-center" style={{ color: '#0D47A1' }}>
            Desafios para Expansão
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Para consolidar a liderança brasileira em biotecnologia agrícola, é necessário enfrentar alguns desafios estratégicos.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Microscope,
                title: 'Pesquisa Científica',
                desc: 'Ampliar investimentos em pesquisa e desenvolvimento de novas variedades adaptadas ao clima tropical.'
              },
              {
                icon: Globe,
                title: 'Regulação Ágil',
                desc: 'Simplificar processos burocráticos para acelerar a aprovação de novas tecnologias biotecnológicas.'
              },
              {
                icon: Leaf,
                title: 'Acesso Democrático',
                desc: 'Garantir que pequenos e médios produtores tenham acesso às inovações biotecnológicas disponíveis.'
              },
              {
                icon: TrendingUp,
                title: 'Fortalecimento Industrial',
                desc: 'Fortalecer a cadeia de bioindústrias nacionais para aumentar competitividade global.'
              },
            ].map((challenge, idx) => (
              <Card key={idx} className="p-6 border border-gray-200 bg-gradient-to-br from-white to-gray-50">
                <challenge.icon className="w-12 h-12 mb-4" style={{ color: '#0D47A1' }} />
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#1B5E20' }}>{challenge.title}</h3>
                <p className="text-gray-600">{challenge.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-green-800 text-white">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-4xl font-bold">O Futuro da Agricultura é Agora</h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            A biotecnologia está moldando uma agricultura mais produtiva, sustentável e resiliente. O Brasil está na vanguarda dessa revolução.
          </p>
          <Button className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
            Conheça Mais Sobre Nossas Pesquisas
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4">BioAgro Brasil</h3>
              <p className="text-sm">Promovendo inovação e sustentabilidade no agronegócio brasileiro através da biotecnologia.</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Navegação</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#beneficios" className="hover:text-white transition">Benefícios</a></li>
                <li><a href="#culturas" className="hover:text-white transition">Culturas</a></li>
                <li><a href="#impacto" className="hover:text-white transition">Impacto</a></li>
                <li><a href="#desafios" className="hover:text-white transition">Desafios</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Contato</h3>
              <p className="text-sm">Email: contato@bioagrobrasil.com.br</p>
              <p className="text-sm">Telefone: (11) 3000-0000</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2026 BioAgro Brasil. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
