import Image from "next/image";

/**
 * Hand-painted wedding artwork (public/art/*.webp, transparent backgrounds).
 * Originals live in /design-assets. Regenerate sizes if you replace a file.
 */
const art = {
  brass_diya_ring_cushion: [689, 309, "A brass diya beside a red cushion"],
  bridal_kaleere_hangings: [403, 800, "Golden bridal kaleere hangings"],
  dholak_haldi_bowls: [684, 601, "Dholak with haldi bowls and flowers"],
  floral_garland_swag: [739, 479, "A floral garland swag"],
  hero_crest_plaque: [1200, 692, ""],
  floral_ribbon_scroll_banner: [900, 303, "A floral ribbon banner"],
  gold_mandala_monogram_crest: [799, 800, "A floral gold mandala crest"],
  gold_ornamental_dividers: [900, 152, "A gold ornamental divider"],
  golden_ganesha_motif: [461, 665, "Lord Ganesha"],
  indian_sweets_mithai_platter: [800, 586, "A platter of Indian sweets"],
  mangal_kalash: [642, 800, "A mangal kalash with coconut, mango leaves and marigolds"],
  mehendi_henna_hands: [745, 800, "Hands decorated with mehendi"],
  peacock_feathers: [656, 798, "Peacock feathers"],
  pink_gold_lotus: [595, 523, "A pink lotus"],
  rose_floral_bouquet: [775, 792, "A bouquet of roses"],
  shagun_thali_with_coconut_pan: [720, 718, "A shagun thali"],
  shehnai_tabla_instruments: [800, 594, "Shehnai and tabla"],
  sitar_floral_accent: [635, 747, "A sitar with flowers"],
  varmala_wedding_garlands: [696, 800, "Varmala wedding garlands"],
  wedding_rings_florals: [800, 532, "Wedding rings with flowers"],
  // corners, gates & single flowers
  corner_floral_gold_frame: [566, 600, ""],
  corner_gold_filigree_bracket: [478, 500, ""],
  corner_vine_hanging_lantern: [383, 600, ""],
  floral_gate_pillar_column: [173, 500, ""],
  hero_welcome_arch_gate: [1200, 689, "A welcome arch with pink curtains"],
  gate_frame: [672, 900, "A royal palace gate"],
  royal_red_dark_gold_wax_seal: [231, 420, "A red and dark-gold lotus wax seal with ribbons and a rose"],
  royal_pepper_logo: [360, 208, "Royal Pepper Hotel & Resorts logo"],
  bridal_doli_palanquin: [700, 528, "A bridal doli (palanquin)"],
  decorated_wedding_home: [840, 793, "The family home decorated with marigold garlands, rangoli and diyas"],
  sangeet_wedding_dance: [700, 674, "The couple dancing at the sangeet"],
  vivah_vedi_ceremony_altar: [800, 671, "The vivah vedi with the sacred fire"],
  indian_wedding_bride_dulhan: [371, 800, "Illustration of an Indian bride (dulhan)"],
  indian_wedding_groom_dulha: [479, 800, "Illustration of an Indian groom (dulha)"],
  bride_symbol_maang_tikka_nath: [420, 399, "Maang tikka and nath"],
  groom_symbol_safa_kalgi: [420, 412, "Safa with kalgi"],
  modern_wedding_venue_glass_pavilion_terrace: [778, 494, "Watercolour of a garden wedding venue with a glass pavilion"],
  gate_door_left: [201, 626, ""],
  gate_door_right: [201, 626, ""],
  single_falling_rose_petal: [239, 240, ""],
  single_ivory_rose_bud_drop_asset: [206, 240, ""],
  single_marigold_flower_drop_asset: [240, 230, ""],
  single_mogra_jasmine_drop_asset: [240, 223, ""],
  single_pink_rose_drop_asset: [240, 223, ""],
} as const;

export type ArtName = keyof typeof art;

export default function Art({
  name,
  className,
  priority,
  decorative = true,
  sizes = "(min-width: 1024px) 400px, 50vw",
}: {
  name: ArtName;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
  sizes?: string;
}) {
  const [w, h, alt] = art[name];
  return (
    <Image
      src={`/art/${name}.webp`}
      width={w}
      height={h}
      alt={decorative ? "" : alt}
      aria-hidden={decorative || undefined}
      priority={priority}
      sizes={sizes}
      // files are already compressed transparent WebP — serve as-is so the alpha channel is preserved
      unoptimized
      draggable={false}
      className={`pointer-events-none select-none ${className ?? ""}`}
    />
  );
}

/** Gold ornamental divider used under every heading. */
export function GoldDivider({ className }: { className?: string }) {
  return <Art name="gold_ornamental_dividers" sizes="320px" className={`h-auto ${className ?? "w-64"}`} />;
}

/** Mirrored pair of corner ornaments for the top (or bottom) of a section. */
export function Corners({
  name,
  className = "w-28 sm:w-40 lg:w-48",
  bottom = false,
  swap = false,
}: {
  name: "corner_floral_gold_frame" | "corner_gold_filigree_bracket" | "corner_vine_hanging_lantern";
  className?: string;
  bottom?: boolean;
  /** mirror the artwork the other way round (left gets the flipped copy, right the original) */
  swap?: boolean;
}) {
  const plain = bottom ? "bottom-0 -scale-y-100" : "top-0";
  const flipped = bottom ? "bottom-0 -scale-100" : "top-0 -scale-x-100";
  return (
    <>
      <Art name={name} sizes="220px" className={`absolute left-0 -z-10 h-auto ${swap ? flipped : plain} ${className}`} />
      <Art name={name} sizes="220px" className={`absolute right-0 -z-10 h-auto ${swap ? plain : flipped} ${className}`} />
    </>
  );
}
