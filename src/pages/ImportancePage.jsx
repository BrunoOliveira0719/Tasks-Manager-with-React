import { Link } from "react-router-dom";
import TitleMain from "../components/TitleMain";

export default function ImportancePage() {
    return (
        <div className="w-screen h-screen bg-slate-700 flex items-center flex-col">
            <TitleMain>Importance Task Manager</TitleMain>
            <TitleMain><Link to="/">Task Manager</Link></TitleMain>
            <div className="bg-white w-[50%] h-[60%] rounded-lg mt-auto mb-auto">
                <p className="font-sans md:text-lg leading-relaxed p-5">
                    Organizar tudo o que precisamos fazer no dia a dia pode ser um verdadeiro desafio. Um task manager, ou gerenciador de tarefas, ajuda justamente nisso: ele permite registrar tudo o que precisa ser feito, definir prazos e prioridades, e acompanhar o andamento das atividades. Isso evita aquela sensação de estar sempre apagando incêndios, ajuda a não esquecer compromissos importantes e dá uma visão mais clara do que realmente precisa da nossa atenção. <br />
                </p>
                <p className="font-sans md:text-lg leading-relaxed p-5">
                    Para quem trabalha em equipe, o task manager também faz toda a diferença. Ele facilita a divisão de tarefas, melhora a comunicação entre os membros e deixa claro quem está responsável por cada etapa. Além disso, ao ter tudo organizado em um só lugar, a gente sente menos ansiedade e consegue focar melhor na execução — em vez de gastar energia tentando lembrar o que precisa ser feito.
                </p>
            </div>
        </div>
    );
};