"use client";

import { DashboardLayout } from "@/layouts/DashboardLayout";
import { ProductForm } from "@/components/features/ProductForm";

export default function Home() {
    return (
        <DashboardLayout>
            <ProductForm />
        </DashboardLayout>
    );
}
