import ContentCard from "../common/content-card"

const HomeFeed = () => {
    return (
        <div className="flex-1 flex flex-col items-center bg-parchment">
            <div className="w-6/12 flex-1">
                <ContentCard />
                <ContentCard />
            </div>
        </div>
    )
}

export default HomeFeed