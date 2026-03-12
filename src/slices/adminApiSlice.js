import { apiSlice } from './apiSlice';
import { ADMIN_URL } from '../constants';

export const adminApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getIntelligenceData: builder.query({
            query: () => ({
                url: `${ADMIN_URL}/intelligence`,
            }),
            keepUnusedDataFor: 5,
        }),
    }),
});

export const { useGetIntelligenceDataQuery } = adminApiSlice;

