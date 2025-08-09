"use server"

import { Product, ProductFilters } from "@/lib/types";
import { BrandsResponse, CategoriesResponse, ProductsResponse, ProductResponse, AttributeResponse } from "@/lib/types/response";

export async function getPrododuct(slug: string): Promise<ProductResponse >{
        try {
            const headers={
                "Content-Type": "application/json",
            }
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/product/slug/${slug}`, { headers: headers, next: { tags: ["products"] }})
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`)
        }
        return response.json();
 
    } catch (error: any) {
        // return {error}
        throw new Error("Une erreur est survenue" +( error?.message ?? "") );
        
    }
}

export async function getPrododucts(filters: ProductFilters): Promise<ProductsResponse >{
    // return fetch(`${process.env.API_PROD_URL}product`, {next: { tags: ["products"] }})
        try {
            const headers={
                "Content-Type": "application/json",
            }
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/product`, { headers: headers, next: { tags: ["products"] }})
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`)
        }
        return response.json();
        // const productData = await res.json();
        // if(productData.status === 201 || productData.status === 2000){
        //     return {data: productData as ProductsResponse }
        // }
        // else{
        //     return {data: {} as ProductsResponse}
        // }
        // return notFound()
    } catch (error: any) {
        // return {error}
        throw new Error("Une erreur est survenue" +( error?.message ?? "") );
        
    }
}

export async function getCategories(filters?: ProductFilters): Promise<CategoriesResponse >{
        try {
            const headers={
                "Content-Type": "application/json",
            }
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/category`, { headers: headers, next: { tags: ["categories"] }})
            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`)
            }
        return response.json();
    } catch (error: any) {
        // return {error}
        throw new Error("Une erreur est survenue" +( error?.message ?? "") );
        
    }
}

export async function getBrands(filters?: ProductFilters): Promise<BrandsResponse >{
        try {
            const headers={
                "Content-Type": "application/json",
            }
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/brand`, { headers: headers, next: { tags: ["brand"] }})
            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`)
            }
        return response.json();
    } catch (error: any) {
        // return {error}
        throw new Error("Une erreur est survenue" +( error?.message ?? "") );
        
    }
}

export async function getAttributes(filters?: ProductFilters): Promise<AttributeResponse >{
        try {
            const headers={
                "Content-Type": "application/json",
            }
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/attribute`, { headers: headers, next: { tags: ["attribute"] }})
            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`)
            }
        return response.json();
    } catch (error: any) {
        // return {error}
        throw new Error("Une erreur est survenue" +( error?.message ?? "") );
        
    }
}
