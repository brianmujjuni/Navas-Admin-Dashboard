import axios from "axios";
import customAxios from "../custom-axios";
   
export async function getClients(){
    try {
        const response = await customAxios.get("clients/all");
        if (response) {
        return response.data.data;
        } else {
        throw Error("Failed to get clients");
        }
    } catch (error) {
        throw Error(`err: ${(error as any).message}`);
    }
}

export async function getDevicesByClient(clientId: string){
   
    try {
        const response = await customAxios.get(`devices/configured/${clientId}/client`);
        if (response) {
        return response.data.data;
        } else {
        throw Error("Failed to get devices");
        }
    } catch (error) {
        throw Error(`err: ${(error as any).message}`);
    }
}


export async function getReports(clientId: string, deviceId: string, startDate: string, endDate: string){
    try {
        const response = await customAxios.get(`reports/${clientId}/${deviceId}/${startDate}/${endDate}`);
        if (response) {
        return response.data.data;
        } else {
        throw Error("Failed to get reports");
        }
    } catch (error) {
        throw Error(`err: ${(error as any).message}`);
    }
}