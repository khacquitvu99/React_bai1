import Card from "./Card"
export default function List() {
    return (
        <div className="flex columns-4 gap-5 justify-center">
            <Card />
            <Card />
            <Card />
            <Card />
        </div>
    )
}