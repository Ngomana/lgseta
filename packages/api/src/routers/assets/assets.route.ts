import { PostAssetDto, PostAssetDetails, PostSoftwareDetails, PostLicenseDetails, postSoftwareDto, postLicenseDto } from "@athlon/types";
import { createTRPCRouter, protectedProcedure, TRPCContext } from "../../trpc";
import { createLicenseService } from "./services/licenses/create.licenses.service";
import { fetchLicensesService } from "./services/licenses/fetch.licenses.service";
import { createAssetService } from "./services/create.asset.service";
import { createSoftwareService } from "./services/software/create.software.service";
import { fetchAssetService } from "./services/fetch.asset.service";

export const assetRoute = createTRPCRouter({
    createAsset: protectedProcedure
        .input(PostAssetDto)
        .mutation(async ({ input, ctx }: { input: PostAssetDetails, ctx: TRPCContext }) => {
            try {
                const result = await createAssetService(input, ctx);

                return {
                    success: true,
                    data: result,
                    message: "Asset created successfully"
                };
            } catch (error) {
                console.error("Error creating asset:", error);
                return {
                    success: false,
                    message: "Failed to create asset"
                };
            }
        }),
    createSoftware: protectedProcedure
        .input(postSoftwareDto)
        .mutation(async ({ input, ctx }: { input: PostSoftwareDetails, ctx: TRPCContext }) => {
            try {
                const result = await createSoftwareService(input, ctx);
            return {
                success: true,
                data: result,
                message: "Software created successfully"
            };
            } catch (error) {
                console.error("Error creating software:", error);
                return {
                    success: false,
                    message: "Failed to create software"
                };
            }
        }),
    createLicense: protectedProcedure
        .input(postLicenseDto)
        .mutation(async ({ input, ctx }: { input: PostLicenseDetails, ctx: TRPCContext }) => {
            try {
                const result = await createLicenseService(input, ctx);
                return {
                    success: true,
                    data: result,
                    message: "License created successfully"
                };
            } catch (error) {
                console.error("Error creating license:", error);
                return {
                    success: false,
                    message: "Failed to create license"
                };
            }
        }),
    fetchAllAssets: protectedProcedure
        .query(async ({ ctx }: { ctx: TRPCContext }) => {
            try {
                const assets = await fetchAssetService(ctx);
                return {
                    success: true,
                    data: assets,
                    message: "Assets fetched successfully"
                };
            } catch (error) {
                console.error("Error fetching assets:", error);
                return {
                    success: false,
                    message: "Failed to fetch assets"
                };
            }
        }),
    fetchAllLicenses: protectedProcedure
        .query(async ({ ctx }: { ctx: TRPCContext }) => {
            try {
                const licenses = await fetchLicensesService(ctx);
                return {
                    success: true,
                    data: licenses,
                    message: "Licenses fetched successfully"
                };
            } catch (error) {
                console.error("Error fetching all licenses:", error);
                return {
                    success: false,
                    message: "Failed to fetch all licenses"
                };
            }
        }),
    fetchAllSoftware: protectedProcedure
        .query(async ({ ctx }: { ctx: TRPCContext }) => {
            try {
                const software = await fetchLicensesService(ctx);
                return {
                    success: true,
                    data: software,
                    message: "Software fetched successfully"
                };
            } catch (error) {
                console.error("Error fetching all software:", error);
                return {
                    success: false,
                    message: "Failed to fetch all software"
                };
            }
        }),
});