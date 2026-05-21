
interface IButton {
    isSubmitting: boolean;
    style: string
}

export function ButtonPersonalizado({isSubmitting, style}: IButton) {
    return (
        <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition houver:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
                    >
                        {isSubmitting ? "Entrando..." : "Entrar"}
                    </button>
    )
}