export const familyData = {
    name: "Opanyin Kofi Agyeman",
    attributes: {
        role: "Root Ancestor (Abusuapanyin)",
        gender: "Male",
    },
    children: [
        {
            name: "Nana Nyarko",
            attributes: {
                role: "Branch Head",
                gender: "Female",
                branch: "Nana Nyarko's Family"
            },
            children: [
                {
                    name: "Kwame Owusu",
                    attributes: { role: "Member", gender: "Male" },
                },
                {
                    name: "Ama Serwaa",
                    attributes: { role: "Member", gender: "Female" },
                    children: [
                        { name: "Kojo Boakye", attributes: { role: "Member", gender: "Male" } }
                    ]
                },
            ],
        },
        {
            name: "Adwoa Amponsah",
            attributes: {
                role: "Branch Head",
                gender: "Female",
                branch: "Adwoa Amponsah's Family"
            },
            children: [
                {
                    name: "Yaw Mensah",
                    attributes: { role: "Member", gender: "Male" },
                },
            ]
        },
        {
            name: "Akua Nyarko",
            attributes: {
                role: "Branch Head",
                gender: "Female",
                branch: "Akua Nyarko's Family"
            },
            children: [
                {
                    name: "Abena Osei",
                    attributes: { role: "Member", gender: "Female" },
                },
                {
                    name: "Kofi Annan",
                    attributes: { role: "Member", gender: "Male" },
                },
            ],
        },
    ],
};
