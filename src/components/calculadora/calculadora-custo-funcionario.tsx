"use client";

import { useMemo, useState } from "react";
import { formatarReais, lerValor } from "@/lib/folha";
import { REGIMES_CUSTO, type RegimeCusto, calcularCusto } from "@/lib/custo-funcionario";
import { BotaoImprimir, CampoDependentes, CampoNumero, CampoReais, Cartao, Chave, ComoCalculado, Destaque, Linha, Opcoes, Quadro, porcento } from "./campos";

export function CalculadoraCustoFuncionario() {
  const [salario, setSalario] = useState("");
  const [regime, setRegime] = useState<RegimeCusto>("simples");
  const [rat, setRat] = useState<"1" | "2" | "3">("2");
  const [fap, setFap] = useState(1);
  const [terceiros, setTerceiros] = useState(5.8);
  const [vt, setVt] = useState("");
  const [vr, setVr] = useState("");
  const [plano, setPlano] = useState("");
  const [outros, setOutros] = useState("");
  const [provisoes, setProvisoes] = useState(true);
  const [dependentes, setDependentes] = useState(0);

  const valorSalario = lerValor(salario);
  const r = useMemo(
    () =>
      calcularCusto({
        salario: valorSalario,
        regime,
        rat: Number(rat) / 100,
        fap,
        terceiros: terceiros / 100,
        valeTransporte: lerValor(vt),
        valeRefeicao: lerValor(vr),
        planoSaude: lerValor(plano),
        outrosBeneficios: lerValor(outros),
        provisoes,
        dependentes,
      }),
    [valorSalario, regime, rat, fap, terceiros, vt, vr, plano, outros, provisoes, dependentes],
  );

  const reg = REGIMES_CUSTO[regime];

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados da contratação">
        <div className="flex flex-col gap-5">
          <CampoReais rotulo="Salário bruto mensal" ajuda="Salário registrado na carteira." valor={salario} onChange={setSalario} destaque />
          <Opcoes
            rotulo="Regime tributário da empresa"
            valor={regime}
            onChange={setRegime}
            opcoes={(Object.keys(REGIMES_CUSTO) as RegimeCusto[]).map((k) => ({ valor: k, rotulo: REGIMES_CUSTO[k].rotulo }))}
          />
          {reg.rat && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Opcoes
                rotulo="RAT"
                ajuda="Risco da atividade, pelo CNAE."
                valor={rat}
                onChange={setRat}
                opcoes={[
                  { valor: "1", rotulo: "1%" },
                  { valor: "2", rotulo: "2%" },
                  { valor: "3", rotulo: "3%" },
                ]}
              />
              <CampoNumero rotulo="FAP" ajuda="De 0,5 a 2,0. Consulte no FAPWeb." valor={fap} onChange={setFap} min={0.5} max={2} passo={0.0001} />
            </div>
          )}
          {reg.terceiros && (
            <CampoNumero
              rotulo="Terceiros (Sistema S e outros)"
              ajuda="5,8% para a maioria das empresas de comércio e serviços. Confira o FPAS da empresa."
              valor={terceiros}
              onChange={setTerceiros}
              max={6}
              passo={0.1}
              sufixo="%"
            />
          )}
          <CampoReais rotulo="Vale-transporte (custo mensal)" ajuda="Valor total das passagens. O empregado paga até 6% do salário." valor={vt} onChange={setVt} />
          <div className="grid gap-5 sm:grid-cols-2">
            <CampoReais rotulo="Vale-refeição ou alimentação" valor={vr} onChange={setVr} />
            <CampoReais rotulo="Plano de saúde" ajuda="Parte paga pela empresa." valor={plano} onChange={setPlano} />
          </div>
          <CampoReais rotulo="Outros benefícios" ajuda="Seguro de vida, auxílio-creche, cesta básica etc." valor={outros} onChange={setOutros} />
          <Chave
            rotulo="Incluir provisões"
            ajuda="Reserva mensal para 13º, férias + 1/3 e multa de 40% do FGTS, com os encargos."
            ligado={provisoes}
            onChange={setProvisoes}
          />
          <CampoDependentes valor={dependentes} onChange={setDependentes} />
        </div>
      </Cartao>

      <Cartao titulo="Custo mensal" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Custo total para a empresa"
          valor={r.custoMensal}
          apoio={valorSalario ? `${r.proporcao.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}× o salário · ${formatarReais(r.custoAnual)} por ano` : "Informe o salário para calcular"}
        />
        <dl className="mt-3">
          <Linha rotulo="Salário bruto" valor={valorSalario} tipo="provento" />
          <Linha rotulo="FGTS" detalhe={porcento(r.aliquotas.fgts)} valor={r.encargos.fgts} tipo="provento" />
          {reg.patronal && <Linha rotulo="INSS patronal" detalhe={porcento(r.aliquotas.patronal)} valor={r.encargos.patronal} tipo="provento" />}
          {reg.rat && (
            <Linha
              rotulo="RAT ajustado (RAT × FAP)"
              detalhe={`${rat}% × ${fap.toLocaleString("pt-BR", { maximumFractionDigits: 4 })} = ${(r.aliquotas.rat * 100).toLocaleString("pt-BR", { maximumFractionDigits: 4 })}%`}
              valor={r.encargos.rat}
              tipo="provento"
            />
          )}
          {reg.terceiros && <Linha rotulo="Terceiros" detalhe={porcento(r.aliquotas.terceiros)} valor={r.encargos.terceiros} tipo="provento" />}
          {provisoes && <Linha rotulo="Provisões" detalhe="13º, férias + 1/3, encargos e multa do FGTS" valor={r.totalProvisoes} tipo="provento" />}
          {r.totalBeneficios > 0 && <Linha rotulo="Benefícios" detalhe="Parte paga pela empresa" valor={r.totalBeneficios} tipo="provento" />}
          <Linha rotulo="Custo mensal" valor={r.custoMensal} tipo="provento" />
        </dl>

        {valorSalario > 0 && (
          <>
            {provisoes && (
              <Quadro titulo="Provisões do mês">
                <Linha rotulo="13º salário" detalhe="1/12 do salário" valor={r.decimo} />
                <Linha rotulo="Férias + 1/3" detalhe="1/12 do salário + 1/3" valor={r.ferias} />
                <Linha rotulo="Encargos sobre as provisões" detalhe={porcento(r.aliquotaEncargos)} valor={r.encargosProvisoes} />
                <Linha rotulo="Multa de 40% do FGTS" detalhe="Para uma demissão sem justa causa" valor={r.multaFgts} />
              </Quadro>
            )}
            {r.totalBeneficios > 0 && (
              <Quadro titulo="Benefícios">
                {lerValor(vt) > 0 && <Linha rotulo="Vale-transporte" detalhe={`${formatarReais(lerValor(vt))} − ${formatarReais(r.descontoVt)} pagos pelo empregado`} valor={r.vtEmpresa} />}
                {lerValor(vr) > 0 && <Linha rotulo="Vale-refeição ou alimentação" valor={lerValor(vr)} />}
                {lerValor(plano) > 0 && <Linha rotulo="Plano de saúde" valor={lerValor(plano)} />}
                {lerValor(outros) > 0 && <Linha rotulo="Outros benefícios" valor={lerValor(outros)} />}
              </Quadro>
            )}
            <Quadro titulo="Para o empregado">
              <Linha rotulo="Salário líquido estimado" detalhe="Depois de INSS, IR e vale-transporte" valor={r.liquidoEmpregado} />
            </Quadro>
            <ComoCalculado>
              <p>
                <b className="text-noite">Encargos sobre a folha:</b>{" "}
                {regime === "simples"
                  ? "nos anexos I, II, III e V do Simples, o INSS patronal já está no DAS. Sobra só o FGTS de 8%."
                  : regime === "simplesIV"
                    ? "no anexo IV do Simples, a empresa paga 20% de INSS patronal e o RAT fora do DAS, mas não paga terceiros."
                    : "no Lucro Presumido e no Real, a empresa paga 20% de INSS patronal, RAT × FAP e terceiros, além do FGTS."}{" "}
                Total: {porcento(r.aliquotaEncargos)} do salário.
              </p>
              <p>
                <b className="text-noite">Provisões:</b> todo mês a empresa reserva 1/12 do 13º e 1/12 das férias com o adicional de 1/3. Sobre
                eles também incidem os encargos.
              </p>
              <p>
                <b className="text-noite">Fora da conta:</b> horas extras, adicionais, exames ocupacionais, uniformes e a desoneração da folha
                (em transição até 2028), que mudam o custo real.
              </p>
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
