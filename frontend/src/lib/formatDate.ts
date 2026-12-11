export function formatDate(date: string){
        const now = new Date();
        const postDate = new Date(date);

        const diff = now.getTime() - postDate.getTime();

        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days =  Math.floor(diff / 86400000);

        if (seconds < 60) return `${seconds}s`;
        if (minutes < 60) return `${minutes}m`;
        if (hours < 24) return `${hours}h`;
        if (days < 14) return `${days}d`;

        return postDate.toLocaleDateString("eng-us", {
            month: "short",
            day: "numeric",
            year: now.getFullYear() !== postDate.getFullYear()
                ? "numeric"
                : undefined,
        })

    }