import './styles.css'
import bolo_1 from './imagens/bolo1.jpg'
import bolo_2 from './imagens/bolococo.jpeg'
import bolo_3 from '././imagens/bolomorango.webp'
import coxinha from './imagens/coxinha.jpg'
import kique from './imagens/kibe.jpeg'
import empada from './imagens/empada.jpg'
import torta_bri from './imagens/tortabrigadeiro.jpg'
import torta_maracuja from './imagens/tortamaracuja.jpg'
import tortaseca from './imagens/tortacarneseca.jpg'
import bri_oreo from './imagens/brigadeirooreo.jpg'
import bri_pacoca from './imagens/brigadeiropacoca.jpeg'
import bri_leiteninho from './imagens/brigadeiroleiteninho.jpg'

export default function ComidaPage() {
    return (
        <main>
            <h1>Nossos Cardápios</h1>
            <section className="categoria">
                <h2>Bolos</h2>
                <div className="lista-item">
                    <div className="item">
                        <img src={bolo_1} alt="" />
                        <h3>Bolo de M&M's</h3>
                        <p>Massa artesanal de chocolate, recheio cremoso, borda completa de barras de Kit Kat e topo recheado de M&M's. Crocante por fora, macio por dentro e chocolatudo na medida certa.</p>
                         <span>R$ 85,30</span>
                    </div>    
                    <div className="item">
                        <img src={bolo_2} alt="" />
                        <h3>Bolo de Coco</h3>
                        <p>Massa branca artesanal bem fofinha e úmida com sabor suave de coco, finalizada com uma camada cremosa de glacê e coco ralado. Clássico, leve e na medida certa para o café da tarde ou ocasiões especiais. </p>
                        <span>R$ 23,80 </span> 
                    </div>
                    <div className="item">
                        <img src={bolo_3} alt="" />
                        <h3>Bolo de Morango </h3>
                        <p>Massa artesanal macia e úmida combinada com pedaços frescos de morango e uma generosa cobertura cremosa de Nutella original. O equilíbrio perfeito entre o frescor levemente ácido da fruta e o sabor marcante do creme de avelã.</p>
                        <span>R$ 50</span>
                    </div>
                </div>
            </section>
            <section className="categoria">
                <h2>Tortas</h2>
                <div className="lista-item">
                    <div className="item">
                        <img src={torta_bri} alt=""/>
                        <h3>Torta de Brigadeiro</h3>
                        <p>Base crocante e saborosa recheada com um creme intenso e aveludado de brigadeiro gourmet feito com Nutella original. Cremosa na medida certa, derrete na boca e entrega o verdadeiro sabor do chocolate com avelã a cada fatia </p>
                        <span>R$ 85,10</span>    
                    </div>
                    <div className="item">
                        <img src={torta_maracuja} alt=""/>
                        <h3>Torta de Maracujá</h3>
                        <p>Base crocante combinada com camadas cremosas de mousse intenso de maracujá e creme suave de Leite Ninho. O contraste perfeito entre o azedinho refrescante da fruta e a doçura aveludada do leite em pó. </p>
                        <span>R$ 72,55</span>
                    </div>
                    <div className="item">
                        <img src={tortaseca} alt=""/>
                        <h3>Torta de Carne Seca</h3>
                        <p>Massa leve e dourada que derrete na boca, generosamente recheada com carne seca defumada desfiada, temperada no ponto certo e combinada com um toque cremoso irresistível. Sabor marcante e artesanal, ideal para lanches, refeições rápidas ou encomendas especiais. </p>
                        <span>R$ 83,99</span>
                   </div>                  
                </div>
            </section>    

            <section className="categoria">
                <h2>Salgados</h2>
                <div className="lista-item">
                    <div className="item">
                        <img src={coxinha} alt="" />
                        <h3>Coxinha de Frango para Festas e Eventos (30 unidades)</h3>
                        <p>Massa artesanal macia por dentro e super crocante por fora, generosamente recheada com frango desfiado bem temperado e cremoso. O tamanho ideal para servir em aniversários, reuniões, confraternizações e eventos com praticidade e sabor irresistível </p>
                        <span>R& 34,99</span>
                    </div>
                    <div className="item">
                        <img src={kique} alt="" />
                        <h3>Kibe</h3>
                        <p>Kibe de festa ou eventos 30 unidades</p>
                        <span>R$ 34,99</span>
                    </div>
                    <div className="item">
                        <img src={empada} alt="" />
                        <h3>Empada de Frango para Festas e Eventos (30 unidades)</h3>
                        <p>Massa artesanal leve e amanteigada que derrete na boca, recheada com frango desfiado cremoso e bem temperado. Um clássico indispensável para servir em aniversários, coquetéis, reuniões e eventos com praticidade e muito sabor.</p>
                        <span>R$ 45,99</span>
                    </div>
                </div>
            </section>
            <section className="categoria">
                <h2>Brigadeiros</h2>
                <div className="lista-item">
                    <div className="item">
                        <img src={bri_oreo} alt=""/>
                        <h3>Brigadeiro Gourmet de Oreo com Nutella (30 unidades)</h3>
                        <p>Massa cremosa de brigadeiro gourmet com pedaços crocantes de biscoito Oreo, finalizado com um toque generoso de Nutella original no topo. O equilíbrio perfeito entre maciez, crocância e muito chocolate com avelã para adoçar festas, eventos ou presentear.</p>
                        <span>R$ 45,99</span> 
                    </div>
                    <div className="item">
                        <img src={bri_pacoca} alt=""/>
                        <h3>Brigadeiro Gourmet de Paçoca (30 unidades)</h3>
                        <p>Massa cremosa de brigadeiro gourmet preparada com amendoim selecionado e envolvida em farelo de paçoca, garantindo um sabor autêntico, aveludado e na doçura certa. Um clássico irresistível para festas, eventos ou para presentear.</p>
                        <span>R$ 45,99</span>
                    </div>
                    <div className="item">
                        <img src={bri_leiteninho} alt=""/>
                        <h3>Brigadeiro Gourmet de Leite Ninho com Nutella (30 unidades)</h3>
                        <p>Massa macia e aveludada de brigadeiro gourmet de Leite Ninho original, finalizada com uma generosa pitanga de Nutella no topo. A combinação clássica e irresistível entre a suavidade do leite em pó e o sabor intenso do creme de avelã para adoçar festas, eventos ou presentear.</p>
                        <span>R$ 45,99</span>
                    </div>
                </div>
             </section>
        </main>

    );
}
