import React from "react";
import { FaShieldAlt, FaLock, FaUserShield, FaDatabase, FaClipboardList, FaEnvelope, FaClock } from "react-icons/fa";

const PrivacyPolicy = () => {
  return (
    <div className="pt-20 px-6 max-w-4xl mx-auto text-gray-800">
      <h1 className="text-3xl font-bold text-center mb-6">Política de Privacidade</h1>
      <p className="text-center text-sm text-gray-500 mb-8">Versão atualizada em 07/03/2025</p>

      {/* Seção: Introdução */}
      <section className="mb-8">
        <p>
          A <strong>BioFábrica de Corais</strong> respeita sua privacidade e está comprometida com a proteção dos seus dados pessoais, conforme a <strong>Lei Geral de Proteção de Dados (LGPD – Lei nº 13.709/2018)</strong>.
        </p>
        <p>
          Esta política esclarece como coletamos, utilizamos e protegemos seus dados. Caso não concorde, recomendamos não utilizar nossos serviços digitais.
        </p>
        <p className="mt-4 text-gray-600">
          Em caso de dúvidas, entre em contato pelo e-mail:{" "}
          <a href="mailto:atendimento@biofabricadecorais.com" className="text-blue-600 underline">
            atendimento@biofabricadecorais.com
          </a>.
        </p>
      </section>

      {/* Seção: Quem somos */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaShieldAlt /> Quem somos?
        </h2>
        <p>
          A <strong>BioFábrica de Corais LTDA</strong> (CNPJ: 41.941.664/0001-32) é controladora dos dados coletados por meio da nossa loja virtual e canais digitais.
        </p>
      </section>

      {/* Seção: Dados coletados */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaDatabase /> Quais dados coletamos e por quê?
        </h2>
        <div className="border rounded-lg p-4 bg-gray-100">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2 px-3">Tipo de Dados</th>
                <th className="py-2 px-3">Exemplos</th>
                <th className="py-2 px-3">Finalidade</th>
                <th className="py-2 px-3">Base Legal</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2 px-3 font-semibold">Dados Cadastrais</td>
                <td className="py-2 px-3">Nome, CPF, e-mail, telefone, endereço</td>
                <td className="py-2 px-3">Identificação do cliente e execução do contrato</td>
                <td className="py-2 px-3">Execução de contrato (art. 7º, V, da LGPD)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 px-3 font-semibold">Dados Financeiros</td>
                <td className="py-2 px-3">Número do cartão, CPF do titular, endereço de cobrança</td>
                <td className="py-2 px-3">Processamento de pagamentos e emissão de notas fiscais</td>
                <td className="py-2 px-3">Execução de contrato (art. 7º, V, da LGPD) e Obrigação legal (art. 7º, II, da LGPD)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 px-3 font-semibold">Dados de Navegação</td>
                <td className="py-2 px-3">Endereço IP, geolocalização, tempo de permanência</td>
                <td className="py-2 px-3">Personalização da experiência do usuário</td>
                <td className="py-2 px-3">Legítimo interesse (art. 7º, IX, da LGPD)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 px-3 font-semibold">Cookies</td>
                <td className="py-2 px-3">Preferências e comportamento online</td>
                <td className="py-2 px-3">Melhoria da experiência e personalização de conteúdo</td>
                <td className="py-2 px-3">Consentimento (art. 7º, I, da LGPD)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold">Dados Sensíveis</td>
                <td className="py-2 px-3">Informações médicas ou de menores</td>
                <td className="py-2 px-3">Atendimento a requisitos específicos de serviços</td>
                <td className="py-2 px-3">Consentimento específico (art. 11, I, da LGPD)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Seção: Como coletamos os dados */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaClipboardList /> Como coletamos seus dados?
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Fornecimento direto: quando você preenche formulários na loja virtual ou interage com nossos canais digitais.</li>
          <li>Coleta automática: através de cookies e tecnologias de rastreamento.</li>
          <li>Terceiros autorizados: como operadoras de pagamento e redes sociais (Google, Facebook, Instagram).</li>
        </ul>
        <p className="mt-4">
          Você pode gerenciar seus cookies nas configurações do seu navegador.
        </p>
      </section>

      {/* Seção: Compartilhamento de dados */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaLock /> Com quem compartilhamos seus dados?
        </h2>
        <div className="border rounded-lg p-4 bg-gray-100 mt-4">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2 px-3">Destinatário</th>
                <th className="py-2 px-3">Finalidade</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2 px-3 font-semibold">Operadores de pagamento</td>
                <td className="py-2 px-3">Processamento de transações financeiras</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 px-3 font-semibold">Prestadores de serviço</td>
                <td className="py-2 px-3">Execução de serviços contratados (ex.: marketing e logística)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold">Autoridades legais e regulatórias</td>
                <td className="py-2 px-3">Cumprimento de obrigações legais e fiscais</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          🔹 <strong>Não vendemos seus dados.</strong> <br />
          🔹 <strong>Não compartilhamos seus dados sem base legal ou seu consentimento.</strong>
        </p>
      </section>



      {/* Seção: Direitos do usuário */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaUserShield /> Seus direitos como titular dos dados
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Confirmar a existência de tratamento de seus dados.</li>
          <li>Acessar seus dados armazenados.</li>
          <li>Corrigir dados incorretos.</li>
          <li>Solicitar exclusão ou anonimização.</li>
          <li>Revogar consentimento.</li>
          <li>Se opor ao uso de seus dados.</li>
        </ul>
      </section>
      <section className="mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaClock /> Por quanto tempo armazenamos seus dados?
        </h2>
        <p className="mt-2">
          Os dados pessoais são armazenados pelo tempo necessário para cumprir suas finalidades, conforme prazos legais.
        </p>

        <div className="border rounded-lg p-4 bg-gray-100 mt-4">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2 px-3">Tipo de Dado</th>
                <th className="py-2 px-3">Prazo de Retenção</th>
                <th className="py-2 px-3">Base Legal</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2 px-3 font-semibold">Dados cadastrais e financeiros</td>
                <td className="py-2 px-3">5 anos após o fim da relação contratual</td>
                <td className="py-2 px-3">Art. 27 do Código de Defesa do Consumidor</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 px-3 font-semibold">Dados de navegação e cookies</td>
                <td className="py-2 px-3">Até a revogação do consentimento</td>
                <td className="py-2 px-3">Consentimento (art. 8º da LGPD)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold">Dados sensíveis (se aplicável)</td>
                <td className="py-2 px-3">Até a prestação do serviço ou revogação do consentimento</td>
                <td className="py-2 px-3">Art. 11 da LGPD</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4">
          Após os prazos estabelecidos, os dados serão excluídos ou anonimizados, salvo se houver obrigação legal em contrário.
        </p>
      </section>
      {/* Seção: Segurança */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaLock /> Como protegemos seus dados?
        </h2>
        <p>
          Adotamos <span className="font-semibold">medidas técnicas e organizacionais</span> para proteger seus dados contra acessos não autorizados e vazamentos, incluindo:
        </p>
        <p className="mt-4">
          🔹 <strong>Criptografia de informações financeiras;</strong> <br />
          🔹 <strong>Restrição de acesso a dados sensíveis;</strong> <br />
          🔹 <strong>Firewalls e monitoramento contínuo de segurança.</strong>
        </p>
        <p className="mt-4">
          ⚠️ <strong className="font-medium">Nenhuma tecnologia é 100% segura, mas <span className="font-bold">nos comprometemos a agir prontamente em caso de incidente.</span></strong>
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaClipboardList /> Relato de Incidentes de Segurança
        </h2>

        <p>
          Em caso de <span className="font-semibold">incidente de segurança com dados pessoais, adotaremos medidas para minimizar impactos e notificaremos a Autoridade Nacional de Proteção de Dados (ANPD) e os titulares afetados</span>, conforme exigido pelo <span className="font-semibold">art. 48 da LGPD.</span>
        </p>
        <p className="mt-4 font-semibold">
          Quem é o Encarregado de Proteção de Dados (DPO)?
        </p>
        <p className="mt-4">
          O Encarregado de Proteção de Dados (DPO) da BioFábrica de Corais é:<br /><br />
          <strong>📌 Nome: Matheus José Da silva</strong> <br />
          <strong>📌 E-mail: atendimento@biofabricadecorais.com</strong>
        </p>
      </section>

      {/* Seção: Alterações na política */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaClipboardList /> Alterações nesta política
        </h2>
        <p className="mt-4">
          Podemos atualizar esta política <span className="font-semibold">a qualquer momento</span>, e eventuais mudanças relevantes serão notificadas.
        </p>
        <p className="mt-4">Última atualização: 07/03/2025.</p>
      </section>

      {/* Seção: Contato */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaEnvelope /> Como entrar em contato?
        </h2>
        <p className="mt-4">
          Para dúvidas ou solicitações, entre em contato:{" "} <br/>
          <a href="mailto:atendimento@biofabricadecorais.com" className="text-blue-600 underline">
            atendimento@biofabricadecorais.com
          </a>.
        </p>
      </section>
    </div >
  );
};

export default PrivacyPolicy;
