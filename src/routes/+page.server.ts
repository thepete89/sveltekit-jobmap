import { Temporal } from "temporal-polyfill";
import { type PageServerLoad } from "./$types";

// open api endpoint - see https://jobsuche.api.bund.dev/
const AGENTUR_ENDPOINT = "https://rest.arbeitsagentur.de/jobboerse/jobsuche-service/pc/v6/jobs";
const JOBDETAIL_AG_BASE = "https://www.arbeitsagentur.de/jobsuche/jobdetail/";

type JobDescription = {
    title: string,
    firm: string,
    lat: number,
    lng: number,
    color?: string,
    url?: string
};

const getMarkerColorByPublishDate = (publishDate: string, callDate: Temporal.PlainDate) => {
    const since = callDate.since(publishDate, {
        smallestUnit: "day"
    });
    // color codes:
    // - green: offerings younger than 7 days
    // - yellow: offerings younger than 28 days (= 4 weeks)
    // - red: offerings younger than 42 days (= 6 weeks)
    // - grey: offerings older than 42 days/6 weeks
    // ADDED: - black: offerings older than 112 days/16 weeks - consider those stale, non-existant, forgotten
    let color = "black";
    if(since.days < 7) {
        color = "green";
    } else if(since.days < 28) {
        color = "orange";
    } else if(since.days < 42) {
        color = "red";
    } else if(since.days < 112) {
        color = "grey";
    }
    return color;
}

export const load: PageServerLoad = async ({ fetch }) => {
    const requestUrl = new URL(AGENTUR_ENDPOINT);
    requestUrl.searchParams.append("angebotsart", "1");
    requestUrl.searchParams.append("berufsfeld", "Softwareentwicklung und Programmierung");
    requestUrl.searchParams.append("wo", "Bamberg");
    requestUrl.searchParams.append("umkreis", "60");
    requestUrl.searchParams.append("zeitarbeit", "false");
    requestUrl.searchParams.append("size", "500");
    const jobsrequest = await fetch(requestUrl, {
        headers: {
            "X-API-Key": "jobboerse-jobsuche"
        }
    });
    const result = await jobsrequest.json();
    const jobs: JobDescription[] = [];
    const now = Temporal.Now.plainDateISO();

    for (const jobRaw of result.ergebnisliste) {
        jobs.push({
            title: jobRaw.stellenangebotsTitel,
            firm: jobRaw.firma,
            lat: jobRaw.stellenlokationen[0].breite,
            lng: jobRaw.stellenlokationen[0].laenge,
            color: getMarkerColorByPublishDate(jobRaw.datumErsteVeroeffentlichung, now),
            url: jobRaw.externeURL ? jobRaw.externeURL : `${JOBDETAIL_AG_BASE}${jobRaw.referenznummer}`
        });
    }

    return {
        jobs
    };
};