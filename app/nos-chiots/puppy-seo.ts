import { siteConfig } from "@/lib/seo-config";
import { type Puppy } from "./puppies";

export function getPuppySlug(name: string) {
    return name
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function getPuppyUrl(puppy: Puppy) {
    return `/nos-chiots/${getPuppySlug(puppy.name)}`;
}

export function getAbsolutePuppyUrl(puppy: Puppy) {
    return `${siteConfig.siteUrl}${getPuppyUrl(puppy)}`;
}

export function getPuppyImageSrc(src: string) {
    return src.startsWith("/") ? src : `/${src}`;
}

export function getPuppyThumbImageSrc(image: Puppy["images"][number]) {
    return getPuppyImageSrc(image.thumbSrc);
}

export function getPuppySourceImageSrc(image: Puppy["images"][number]) {
    return getPuppyImageSrc(image.src);
}

export function getPuppyJpegImageSrc(image: Puppy["images"][number]) {
    return getPuppyImageSrc(image.jpegSrc);
}

export function getPuppyStatus(puppy: Puppy) {
    if (puppy.isAdopted) return "adopted";
    if (puppy.isUpcoming) return "upcoming";
    if (puppy.isReserved) return "reserved";
    return "available";
}

export function getPuppyStatusLabel(puppy: Puppy) {
    const status = getPuppyStatus(puppy);
    const isFemale = puppy.sexe.toLowerCase().includes("femelle");

    if (status === "available") return "Disponible";
    if (status === "upcoming") return "Naissance des chiots";
    if (status === "adopted") return isFemale ? "Adoptée" : "Adopté";
    if (puppy.isReservationPending) return "En cours de réservation";

    return isFemale ? "Réservée" : "Réservé";
}

export function getPuppySeoDescription(puppy: Puppy) {
    return `${puppy.name}, chiot teckel ${puppy.color.toLowerCase()} ${puppy.sexe.toLowerCase()} de l'élevage Exotic Perle Teckel. ${puppy.description}`;
}

export function getPuppyLastModified(puppy: Puppy) {
    return puppy.updatedAt ?? puppy.birthDate;
}

function getPuppyImageUrls(puppy: Puppy) {
    return puppy.images.flatMap((image) => [
        `${siteConfig.siteUrl}${getPuppyJpegImageSrc(image)}`,
        `${siteConfig.siteUrl}${getPuppySourceImageSrc(image)}`,
    ]);
}

function getPuppyAdditionalProperties(puppy: Puppy) {
    return [
        { "@type": "PropertyValue", name: "Race", value: "Teckel" },
        { "@type": "PropertyValue", name: "Couleur", value: puppy.color },
        { "@type": "PropertyValue", name: "Sexe", value: puppy.sexe },
        { "@type": "PropertyValue", name: "Format", value: puppy.size },
        { "@type": "PropertyValue", name: "Pelage", value: puppy.ruler },
        { "@type": "PropertyValue", name: "Poids adulte estimé", value: puppy.weight },
        { "@type": "PropertyValue", name: "Parents", value: puppy.parents.replace("Parents : ", "") },
        { "@type": "PropertyValue", name: "Naissance", value: puppy.age },
        ...(puppy.birthDate ? [{ "@type": "PropertyValue", name: "Date de naissance", value: puppy.birthDate }] : []),
        ...(puppy.pedigree ? [{ "@type": "PropertyValue", name: "Pédigrée", value: puppy.pedigree }] : []),
        { "@type": "PropertyValue", name: "Statut", value: getPuppyStatusLabel(puppy) },
    ];
}

/** Identifiant du nœud JSON-LD généré par buildPuppyPageStructuredData. */
function getPuppyStructuredDataId(puppy: Puppy) {
    const url = getAbsolutePuppyUrl(puppy);

    return `${url}#webpage`;
}

export function buildPuppyPageStructuredData(puppy: Puppy) {
    const url = getAbsolutePuppyUrl(puppy);
    const images = getPuppyImageUrls(puppy);
    const lastModified = getPuppyLastModified(puppy);

    return {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        name: `${puppy.name} - chiot teckel ${puppy.color}`,
        description: puppy.description,
        url,
        primaryImageOfPage: images[0],
        mainEntity: {
            "@type": "Thing",
            "@id": `${url}#puppy`,
            name: `${puppy.name} - chiot teckel ${puppy.color}`,
            description: puppy.description,
            image: images,
            category: "Chiot teckel",
            additionalProperty: getPuppyAdditionalProperties(puppy),
        },
        ...(lastModified ? { dateModified: lastModified } : {}),
    };
}

export function buildPuppyItemListStructuredData(puppies: Puppy[]) {
    const availableCount = puppies.filter((puppy) => getPuppyStatus(puppy) === "available").length;
    const reservedCount = puppies.length - availableCount;

    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": `${siteConfig.siteUrl}/nos-chiots#puppy-list`,
        name: "Chiots teckels de l'élevage Exotic Perle Teckel",
        description: `Liste des chiots teckels présentés par l'élevage Exotic Perle Teckel : ${availableCount} disponible${availableCount > 1 ? "s" : ""} à l'adoption et ${reservedCount} déjà réservé${reservedCount > 1 ? "s" : ""}.`,
        numberOfItems: puppies.length,
        itemListElement: puppies.map((puppy, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: getAbsolutePuppyUrl(puppy),
            name: `${puppy.name} - chiot teckel ${getPuppyStatusLabel(puppy).toLowerCase()}`,
            item: { "@id": getPuppyStructuredDataId(puppy) },
        })),
    };
}
