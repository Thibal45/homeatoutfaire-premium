export const ceilingProject = {
  title: "Rénovation d’un plafond après un dégât des eaux",
  location: "Sainte-Anastasie · Gard",
  description:
    "Réparation du plafond, traitement des marques du fond existant et remise en peinture à Sainte-Anastasie. L’état avant travaux est présenté sous forme de reconstitution illustrative, accompagné du résultat après intervention.",
  steps: [
    "Réparation de la zone trouée et préparation avant mise en peinture.",
    "Application d’une peinture isolante anti-taches pour bloquer les marques du fond existant.",
    "Application d’une peinture de finition mate lessivable.",
  ],
  photos: [
    {
      image: "/images/realisations/plafond-avant-reconstitution.jpg",
      title: "Avant — reconstitution illustrative",
      alt: "Reconstitution illustrative du plafond avant travaux, avec deux zones tachées et une ouverture près du conduit du poêle.",
      label: "Reconstitution illustrative · État avant travaux non photographié",
      caption: "État avant travaux non photographié : reconstitution illustrative à partir d’une photo après intervention.",
      width: 1448,
      height: 1086,
      kind: "reconstitution" as const,
    },
    {
      image: "/images/realisations/plafond-apres-angle-comparable-retouche.jpg",
      title: "Après — plafond rénové",
      alt: "Vue retouchée du plafond blanc après travaux, autour du conduit du poêle, avec les murs orange du séjour.",
      label: "Après intervention · Photo retouchée",
      caption: "Photo après travaux retouchée : luminosité et blanc du plafond harmonisés.",
      width: 1448,
      height: 1086,
      kind: "realisation" as const,
    },
    {
      image: "/images/realisations/plafond-apres-sejour-ameliore.jpg",
      title: "Après — autre vue du séjour",
      alt: "Plafond remis en peinture au-dessus du séjour, avec le conduit du poêle au premier plan et la lumière naturelle sur les meubles.",
      label: "Après intervention · Rendu photo amélioré",
      caption: "Photo après intervention, avec amélioration du rendu de l’image.",
      width: 1448,
      height: 1086,
      kind: "realisation" as const,
    },
  ],
};

const nimesPhotoDirectory = "/images/realisations/nimes-cuisine-salle-deau";

export const nimesProject = {
  id: "nimes-project",
  linkTitle: "Voir le chantier de Nîmes",
  title: "Petits travaux de cuisine et de salle d’eau",
  location: "Nîmes · Gard",
  description:
    "Une plaque à induction remplacée, une prise pour le micro-ondes, un miroir de nouveau éclairé, un sèche-serviettes et des joints sanitaires refaits.",
  photos: [
    {
      image: `${nimesPhotoDirectory}/prise-micro-ondes.webp`,
      title: "Micro-ondes dans sa niche",
      alt: "Micro-ondes branché à la prise posée au fond de la niche du meuble de cuisine.",
      label: "Cuisine · Après intervention",
      caption: "Pose d’une prise à la place du point lumineux qui pendait dans la niche du meuble.",
      width: 1440,
      height: 1080,
    },
    {
      image: `${nimesPhotoDirectory}/cuisine-avant-reconstitue.webp`,
      title: "Cuisine avec l’ancienne plaque",
      alt: "Vue de la cuisine avec le micro-ondes sur le plan de travail et l’ancienne plaque Amica réintégrée à l’image.",
      label: "Cuisine · Avant reconstitué",
      caption: "Avant reconstitué à partir des photos du chantier. L’ancienne plaque a été réintégrée à la vue de la cuisine.",
      width: 1440,
      height: 1048,
    },
    {
      image: `${nimesPhotoDirectory}/plaque-induction.webp`,
      title: "Plaque à induction deux feux",
      alt: "Plaque noire à deux foyers encastrée dans le plan de travail marbré.",
      label: "Cuisine · Après intervention",
      caption: "Remplacement de la plaque à induction deux feux.",
      width: 1080,
      height: 1440,
    },
    {
      image: `${nimesPhotoDirectory}/miroir-interrupteur-prise.webp`,
      title: "Miroir éclairé, interrupteur et prise",
      alt: "Miroir de salle d’eau allumé avec l’interrupteur et la prise installés à sa droite.",
      label: "Salle d’eau · Image tirée de la vidéo après intervention",
      caption: "Pose d’un interrupteur pour rétablir l’éclairage du miroir et d’une prise dans l’emplacement inférieur.",
      width: 1051,
      height: 1440,
    },
    {
      image: `${nimesPhotoDirectory}/seche-serviettes-avant-pose.webp`,
      title: "Emplacement du sèche-serviettes",
      alt: "Mur de la salle d’eau avec les points de fixation et la boîte de raccordement visibles.",
      label: "Salle d’eau · Avant la pose",
      caption: "Emplacement du radiateur et arrivée électrique existante avant la pose.",
      width: 1080,
      height: 1440,
    },
    {
      image: `${nimesPhotoDirectory}/seche-serviettes-installe.webp`,
      title: "Sèche-serviettes électrique installé",
      alt: "Radiateur sèche-serviettes blanc fixé au mur de la salle d’eau.",
      label: "Salle d’eau · Après intervention",
      caption: "Pose murale et raccordement du radiateur sèche-serviettes sur l’arrivée électrique existante.",
      width: 1080,
      height: 1440,
    },
    {
      image: `${nimesPhotoDirectory}/joint-lavabo-apres.webp`,
      title: "Nouveau joint du lavabo",
      alt: "Lavabo blanc de face et nouveau joint le long du carrelage au fond et à gauche.",
      label: "Salle d’eau · Après intervention",
      caption: "Retrait du joint moisi et réfection complète du joint silicone sanitaire du lavabo.",
      width: 1440,
      height: 1080,
    },
    {
      image: `${nimesPhotoDirectory}/joint-douche-preparation.webp`,
      title: "Préparation du receveur de douche",
      alt: "Jonction entre le receveur blanc et le carrelage gris avant la pose du nouveau joint.",
      label: "Douche · Pendant l’intervention",
      caption: "Grattage de l’ancien joint silicone moisi avant la réfection.",
      width: 1080,
      height: 1440,
    },
    {
      image: `${nimesPhotoDirectory}/joint-douche-apres.webp`,
      title: "Nouveau joint du receveur de douche",
      alt: "Joint neuf visible entre le receveur blanc et les parois carrelées de la douche.",
      label: "Douche · Après intervention",
      caption: "Réfection complète du joint silicone sanitaire du receveur de douche.",
      width: 1080,
      height: 1440,
    },
  ],
};

const alesMediaDirectory = "/images/realisations/ales-serrure";

const alesProject = {
  id: "chantier-ales",
  linkTitle: "Voir le chantier d’Alès",
  title: "Ouverture de porte et remplacement de serrure",
  location: "Alès · Gard",
  description:
    "Dans un immeuble à Alès, ouverture d’une porte verrouillée sans dégât sur la porte, remplacement de la serrure, ajustement et essai de fonctionnement.",
  video: `${alesMediaDirectory}/essai-serrure.mp4`,
  photos: [
    {
      image: `${alesMediaDirectory}/porte-ouverte.jpg`,
      title: "Porte ouverte après l’intervention",
      alt: "Porte blanche de l’immeuble entrouverte après le dépannage à Alès.",
      label: "Alès · Après l’ouverture",
      caption: "La porte a été ouverte sans être endommagée.",
      width: 1200,
      height: 1600,
    },
    {
      image: `${alesMediaDirectory}/serrure-remplacee.jpg`,
      title: "Serrure remplacée",
      alt: "Serrure noire montée sur la face intérieure de la porte.",
      label: "Alès · Après le remplacement",
      caption: "Nouvelle serrure en place après l’ajustement.",
      width: 1200,
      height: 1600,
    },
    {
      image: `${alesMediaDirectory}/porte-fermee.jpg`,
      title: "Porte vue de l’extérieur",
      alt: "Vue de la porte blanche en position fermée depuis l’extérieur.",
      label: "Alès · Vue extérieure",
      caption: "Vue d’ensemble de la porte de l’immeuble.",
      width: 1440,
      height: 1080,
    },
  ],
};

const terraceMediaDirectory = "/images/realisations/sainte-anastasie-terrasse";

const terraceProject = {
  id: "chantier-marche-terrasse",
  linkTitle: "Voir la réfection de la marche",
  title: "Réfection d’une marche entre terrasse et piscine",
  location: "Sainte-Anastasie · Gard",
  description:
    "Dépose de l’enduit dégradé de la contremarche, reprise du support et repose d’une dalle descellée. Pose d’un profilé en aluminium, joint souple en pied et finition ton pierre.",
  photos: [
    {
      image: `${terraceMediaDirectory}/marche-renovee.jpg`,
      title: "Marche après la réfection",
      alt: "Vue de la marche de terrasse avec la contremarche rénovée ton pierre et le nouveau profilé.",
      label: "Sainte-Anastasie · Après les travaux",
      caption: "La contremarche rénovée sur toute sa longueur.",
      width: 1200,
      height: 900,
    },
    {
      image: `${terraceMediaDirectory}/contremarche-avant.jpg`,
      title: "Contremarche avant la réfection",
      alt: "Vue de la marche et de l’ancien enduit dégradé avant les travaux.",
      label: "Sainte-Anastasie · Avant les travaux",
      caption: "État de la marche avant la dépose de l’enduit.",
      width: 1200,
      height: 900,
    },
    {
      image: `${terraceMediaDirectory}/dalle-en-cours.jpg`,
      title: "Reprise du support de la dalle",
      alt: "Emplacement réparé au mortier avec la dalle mise de côté avant sa repose.",
      label: "Sainte-Anastasie · Pendant les travaux",
      caption: "Le support de la dalle descellée a été repris avant la repose.",
      width: 1200,
      height: 900,
    },
  ],
};

export const illustrations = [
  {
    href: "/peinture",
    image: "/images/realisations/realisation1.jpg",
    title: "Peinture intérieure",
  },
  {
    href: "/menuiserie",
    image: "/images/realisations/realisation2.jpg",
    title: "Menuiserie",
  },
  {
    href: "/electricite",
    image: "/images/realisations/petits-travaux-electriques-illustration.jpg",
    title: "Petits travaux électriques",
  },
  {
    href: "/plomberie",
    image: "/images/realisations/realisation4.jpg",
    title: "Petits travaux de plomberie",
  },
  {
    href: "/entretien-piscine",
    image: "/images/realisations/realisation5.jpg",
    title: "Entretien piscine",
  },
  {
    href: "/depannage",
    image: "/images/realisations/realisation6.jpg",
    title: "Petit dépannage",
  },
].map((photo) => ({ ...photo, alt: photo.title, label: "Illustration de prestation", kind: "illustration" as const }));

export const initialPhotoCount = ceilingProject.photos.length + illustrations.length;

export const projectReports = [
  { ...nimesProject, offset: initialPhotoCount, video: null },
  { ...alesProject, offset: initialPhotoCount + nimesProject.photos.length },
  {
    ...terraceProject,
    offset: initialPhotoCount + nimesProject.photos.length + alesProject.photos.length,
    video: null,
  },
];

export const gallery = [
  ...ceilingProject.photos,
  ...illustrations,
  ...projectReports.flatMap((project) => project.photos),
];
