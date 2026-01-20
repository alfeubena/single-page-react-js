import { LockKeyhole, TvMinimalPlay } from "lucide-react";
import { useState } from "react";

const Info = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="mt-10 flex items-center w-full justify-between">
      <div className="flex flex-col gap-2 text-[#00A2F7]">
        <p className="font-bold">Pratique com projetos reais</p>
        <p className="w-175 text-sm">
          Em vez de apenas ensinar teoria, focamos em código real para inspirar
          seu próximo projeto. Aprender não precisa ser chato.
        </p>
        <div className="flex items-center gap-4">
          <button
            className="w-45.5 h-8 bg-[#00A2F7] text-white rounded-md cursor-pointer flex justify-center items-center gap-2 hover:opacity-90"
            onClick={() => setShow(!show)}
          >
            <LockKeyhole size={14} />
            {show ? "Bloquear aula" : "Desbloquear aula"}
          </button>

          {show && (
            <p className="flex items-center gap-2 cursor-pointer">
              <TvMinimalPlay size={14} />
              Clique aqui para assistir sua aula
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4 text-[#00A2F7] bg-white rounded-md">
        <p className="font-bold">Curso rápido</p>
        <p className="w-175 text-sm">Cursos práticos de curta duração</p>
        <button className="w-37.5 border py-1 rounded-md cursor-pointer">
          Assistir
        </button>
      </div>
    </div>
  );
};

export default Info;
