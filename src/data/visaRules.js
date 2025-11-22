export const VISA_RULES = {
    "Canada": {
        "Spain": {
            requiresVisa: false,
            message: "Visa-free entry for up to 90 days.",
            details: "As a Canadian citizen, you do not need a visa for short stays in the Schengen area.",
            link: null
        }
    },
    "Iraq": {
        "Spain": {
            requiresVisa: true,
            message: "Schengen Visa Required",
            details: "You must apply for a Schengen visa via the French VFS website (representing Spain in some regions) or the Spanish Consulate.",
            link: "https://visa.vfsglobal.com/irq/en/fra/interim"
        }
    },
    // Fallback for demo purposes
    "default": {
        requiresVisa: true,
        message: "Check Official Requirements",
        details: "Please verify with the nearest embassy.",
        link: "https://www.exteriores.gob.es/en/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx"
    }
};

export const COUNTRIES = ["Canada", "Iraq", "USA", "UK", "France", "Germany", "Japan"];
export const DESTINATIONS = ["Spain", "France", "Italy", "Germany", "Japan", "USA", "Canada"];
