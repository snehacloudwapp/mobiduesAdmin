

export const EndPoint = {

    AUTH: {
        LOGIN: "admin/login"
    },

    HOME: {
        ADDFAQ: "admin/faq/add",
        GETFAQ: "admin/faq/get",
        GETSINGLEFAQ: (id) => `admin/faq/get/${id}`,
        UPDATEFAQ: (id) => `admin/faq/update/${id}`,
        DELETEFAQ: (id) => `admin/faq/delete/${id}`,

    },

    REVIEW: {
        GETREVIEW: "admin/review/get",
        GETSINGLEREVIEW: (id) => `admin/review/${id}`
    },
    CONTACT: {
        GETCONTACT: "/admin/contact/get",
        GETCONTACTBYID: (id) => `admin/contact/view/${id}`,
        DELETECONTACTBYID: (id) => `admin/contact/delete/${id}`
    },
    ABOUT: {
        GETABOUT: "admin/about/get",

    }
}


