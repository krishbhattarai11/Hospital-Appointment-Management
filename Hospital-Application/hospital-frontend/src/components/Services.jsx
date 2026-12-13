
const services = [
    {
        icon: "🩺",
        title: "Expert Doctors",
        description: "Consult experienced and qualified medical professionals."
    },
    {
        icon: "📅",
        title: "Easy Appointments",
        description: "Book your appointments online at your convenience."
    },
    {
        icon: "🏥",
        title: "Quality Healthcare",
        description: "Receive quality healthcare services under one roof."
    }
];

export default function Services() {
    return (
        <section className="services-section">

            <div className="section-heading">
                <p>OUR SERVICES</p>
                <h2>Healthcare Made Easier</h2>
            </div>

            <div className="services-container">

                {services.map((service, index) => (
                    <div className="service-card" key={index}>

                        <div className="service-icon">
                            {service.icon}
                        </div>

                        <h3>{service.title}</h3>

                        <p>{service.description}</p>

                    </div>
                ))}

            </div>

        </section>
    );
}
