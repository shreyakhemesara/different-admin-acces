import React from 'react'
import MainAdminPrivate from '../private/MainAdminPrivate'
import MainAdmin from '../admin/mainAdmin'
const page = () => {
    return (
        <MainAdminPrivate>
            <MainAdmin />
        </MainAdminPrivate>
    )
}

export default page