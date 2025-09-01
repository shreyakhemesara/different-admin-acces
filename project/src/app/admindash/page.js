'use client'
import React from 'react'
import AdminPrivate from '../private/AdminPrivate';
import AdminDash from '../admin/AdminDash';

const page = () => {
    return (

        <AdminPrivate>
            <AdminDash />
        </AdminPrivate>
    )
}

export default page;