import './styles.css'
import instagramImg from './assets/insta.jpeg'
import whatsappImg from './assets/whatsapp.jpeg'
import facebookImg from './assets/facelogo.png'

export default function SobrePage() {
  return (
    <main id="sobre" className="sobre">
      <h2>Sobre Nós</h2>
      <p>
        Na Doce Maria, acreditamos que toda grande celebração merece uma mesa à altura. Nossa cozinha une receitas afetivas ao acabamento artesanal para entregar qualidade, frescor e pontualidade em cada encomenda. Seja um aniversário íntimo em família ou um grande evento corporativo, preparamos tudo sob medida para você aproveitar a festa sem preocupações.
      </p>

      <section>
        <h3>Nossas Redes Sociais</h3>
        <div className="redes">
          <div className="rede-item">
            <img src={whatsappImg} alt="WhatsApp" />
            <span>(71) 98749-3220</span>
          </div>

          <div className="rede-item">
            <img src={instagramImg} alt="Instagram" />
            <span>@confeitariadocemaria</span>
          </div>

          <div className="rede-item">
            <img src={facebookImg} alt="Facebook" />
            <span>Confeitaria Doce Maria</span>
          </div>
        </div>
      </section>
    </main>
  );
}