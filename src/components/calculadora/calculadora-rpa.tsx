"use client";

import { useMemo, useState } from "react";
import { TABELAS, formatarReais, lerValor } from "@/lib/folha";
import { ALIQUOTA_SEST_SENAT, PERFIS_RPA, type PerfilRpa, brutoParaLiquido, calcularRpa } from "@/lib/rpa";
import { BotaoImprimir, CampoDependentes, CampoNumero, CampoReais, Cartao, Chave, ComoCalculado, Destaque, Linha, Opcoes, Quadro, porcento } from "./campos";

type Modo = "bruto" | "liquido";

export function CalculadoraRpa() {
  const [modo, setModo] = useState<Modo>("bruto");
  const [valor, setValor] = useState("");
  const [perfil, setPerfil] = useState<PerfilRpa>("padrao");
  const [dependentes, setDependentes] = useState(0);
  const [iss, setIss] = useState(0);
  const [simples, setSimples] = useState(false);

  const informado = lerValor(valor);
  const r = useMemo(() => {
    const base = { perfil, dependentes, iss: iss / 100, simples };
    const bruto = modo === "bruto" ? informado : brutoParaLiquido(informado, base);
    return { bruto, ...calcularRpa({ ...base, bruto }) };
  }, [modo, informado, perfil, dependentes, iss, simples]);

  const p = PERFIS_RPA[perfil];

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados do serviço">
        <div className="flex flex-col gap-5">
          <Opcoes
            rotulo="O que você quer informar"
            valor={modo}
            onChange={setModo}
            opcoes={[
              { valor: "bruto", rotulo: "Valor bruto" },
              { valor: "liquido", rotulo: "Líquido desejado" },
            ]}
          />
          <CampoReais
            rotulo={modo === "bruto" ? "Valor bruto do serviço" : "Valor líquido que o autônomo quer receber"}
            ajuda={modo === "bruto" ? "Valor combinado antes dos descontos." : "A calculadora encontra o valor bruto do recibo."}
            valor={valor}
            onChange={setValor}
            destaque
          />
          <Opcoes
            rotulo="Tipo de serviço"
            ajuda="Transportadores autônomos têm base reduzida de INSS e IR."
            valor={perfil}
            onChange={setPerfil}
            opcoes={(Object.keys(PERFIS_RPA) as PerfilRpa[]).map((k) => ({ valor: k, rotulo: PERFIS_RPA[k].rotulo }))}
          />
          <CampoDependentes valor={dependentes} onChange={setDependentes} />
          <CampoNumero
            rotulo="ISS retido"
            ajuda="Alíquota do município, de 2% a 5%. Deixe 0 se não houver retenção."
            valor={iss}
            onChange={setIss}
            max={5}
            passo={0.5}
            sufixo="%"
          />
          <Chave
            rotulo="Empresa contratante no Simples Nacional"
            ajuda={`Nos anexos I, II, III e V não há o INSS patronal de ${porcento(TABELAS.cppPatronal)} sobre o RPA.`}
            ligado={simples}
            onChange={setSimples}
          />
        </div>
      </Cartao>

      <Cartao titulo="Recibo de pagamento" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Valor líquido ao autônomo"
          valor={r.liquido}
          apoio={r.bruto ? `Valor bruto do recibo: ${formatarReais(r.bruto)}` : "Informe o valor para calcular"}
        />
        <dl className="mt-3">
          <Linha rotulo="Valor bruto do serviço" valor={r.bruto} tipo="provento" />
          <Linha
            rotulo="INSS (11%)"
            detalhe={r.inssNoTeto ? "Limitado ao teto do INSS" : p.baseInss < 1 ? `Sobre ${porcento(p.baseInss)} do frete` : undefined}
            valor={r.inss}
            tipo="desconto"
          />
          {p.sestSenat && <Linha rotulo="SEST/SENAT" detalhe={`${porcento(ALIQUOTA_SEST_SENAT)} sobre a base do INSS`} valor={r.sestSenat} tipo="desconto" />}
          <Linha
            rotulo="Imposto de Renda (IRRF)"
            detalhe={
              r.bruto
                ? r.irrf.imposto
                  ? `Base ${formatarReais(r.irrf.base)} · alíquota ${porcento(r.irrf.aliquota)}`
                  : r.irrf.impostoTabela > 0
                    ? "Isento pela redução da Lei 15.270/2025"
                    : "Isento"
                : undefined
            }
            valor={r.irrf.imposto}
            tipo="desconto"
          />
          {iss > 0 && <Linha rotulo="ISS" detalhe={`${iss.toLocaleString("pt-BR")}% do valor bruto`} valor={r.iss} tipo="desconto" />}
          <Linha rotulo="Total de descontos" valor={r.descontos} tipo="desconto" />
        </dl>

        {r.bruto > 0 && (
          <>
            <Quadro titulo="Custo para a empresa">
              <Linha rotulo="Valor bruto do serviço" valor={r.bruto} />
              <Linha
                rotulo="INSS patronal"
                detalhe={simples ? "Já incluído no DAS do Simples" : `${porcento(TABELAS.cppPatronal)} sobre ${formatarReais(r.baseInss)}, sem teto`}
                valor={r.patronal}
              />
              <Linha rotulo="Custo total" valor={r.custoEmpresa} tipo="provento" />
            </Quadro>
            <ComoCalculado>
              <p>
                <b className="text-noite">Base do INSS:</b> {porcento(p.baseInss)} do bruto = {formatarReais(r.baseInss)}; 11% limitado ao teto
                de {formatarReais(TABELAS.tetoInss)}.
              </p>
              <p>
                <b className="text-noite">Base do IR:</b> {porcento(p.baseIr)} do bruto ({formatarReais(r.baseIr)}) menos{" "}
                {r.irrf.usouSimplificado
                  ? `o desconto simplificado de ${formatarReais(TABELAS.descontoSimplificado)}`
                  : `INSS e dependentes (${formatarReais(r.irrf.deducoesLegais)})`}{" "}
                = {formatarReais(r.irrf.base)}. IR pela tabela: {formatarReais(r.irrf.impostoTabela)}
                {r.irrf.reducao > 0 && <>, redução da Lei 15.270/2025: − {formatarReais(r.irrf.reducao)}</>}.
              </p>
              <p>
                <b className="text-noite">Outros pagamentos no mês:</b> se o autônomo já contribuiu ao INSS em outra fonte, o desconto pode ser
                menor. Peça a ele a declaração das outras contribuições.
              </p>
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
