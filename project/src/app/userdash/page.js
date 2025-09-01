import React from 'react'
import ProductPrivate from '../private/ProductPrivate'
import UserDash from '../user/UserDash'

const page = () => {
    return (
        <ProductPrivate>
            <UserDash />
        </ProductPrivate>
    )
}

export default page