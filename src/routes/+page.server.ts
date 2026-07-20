import { type PageServerLoad } from "./$types";

const AGENTUR_ENDPOINT = "https://rest.arbeitsagentur.de/jobboerse/jobsuche-service/pc/v6/jobs";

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

    return {
        jobsearchResult: result.ergebnisliste
    };
};