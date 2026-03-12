import { apiSlice } from './apiSlice';
import { BASE_URL } from '../constants';

export const adminApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getIntelligenceData: builder.query({
            query: () => ({
                url: `${BASE_URL}/api/admin/intelligence`,
            }),
            keepUnusedDataFor: 5,
        }),
    }),
});

export const { useGetIntelligenceDataQuery } = adminApiSlice;
