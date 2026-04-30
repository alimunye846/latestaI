export type Category = "Skincare"|"Haircare"|"Body Care"|"Kids";
export type Product={id:string;name:string;category:Category;price:number;description:string;benefits:string[]};
export const categories:Category[]=["Skincare","Haircare","Body Care","Kids"];
export const products:Product[]=[
{id:"grace-dew-serum",name:"Aaliyah’s Grace Dew Serum",category:"Skincare",price:34,description:"Brightening vegan facial serum for a soft glow.",benefits:["Glow support","Lightweight","Daily skincare"]},
{id:"grace-veil-cream",name:"Grace Veil Moisture Cream",category:"Skincare",price:28,description:"Daily organic-inspired face cream for balanced moisture.",benefits:["Hydrating","Soft finish","Vegan"]},
{id:"radiance-cleanser",name:"Aaliyah’s Radiance Cleanser",category:"Skincare",price:22,description:"Gentle botanical cleanser for morning and evening routines.",benefits:["Gentle cleanse","Fresh skin","Daily use"]},
{id:"grace-drops-oil",name:"Grace Drops Facial Oil",category:"Skincare",price:31,description:"Nourishing glow oil inspired by ancestral beauty rituals.",benefits:["Radiance","Softness","Moisture seal"]},
{id:"crown-hair-oil",name:"Crown of Grace Hair Oil",category:"Haircare",price:26,description:"Scalp and strand nourishment for dry hair and protective styles.",benefits:["Scalp care","Shine","Moisture"]},
{id:"silk-curl-cream",name:"Aaliyah’s Silk Curl Cream",category:"Haircare",price:24,description:"Curl defining moisture cream for soft definition.",benefits:["Curl definition","Moisture","Soft hold"]},
{id:"root-revival-mist",name:"Grace Root Revival Mist",category:"Haircare",price:19,description:"Hydrating scalp mist for daily refresh.",benefits:["Refresh","Light moisture","Scalp comfort"]},
{id:"crown-mask",name:"Grace Crown Hair Mask",category:"Haircare",price:29,description:"Deep vegan conditioning mask for soft, manageable hair.",benefits:["Conditioning","Softness","Weekly treatment"]},
{id:"garden-body-wash",name:"Grace Garden Body Wash",category:"Body Care",price:18,description:"Luxury botanical body wash for everyday cleansing.",benefits:["Gentle cleanse","Soft scent","Daily body care"]},
{id:"velvet-body-butter",name:"Aaliyah’s Velvet Body Butter",category:"Body Care",price:25,description:"Rich shea and cocoa-inspired body butter for deep moisture.",benefits:["Deep moisture","Soft skin","Rich texture"]},
{id:"body-polish",name:"Grace Glow Body Polish",category:"Body Care",price:21,description:"Gentle sugar-style body exfoliator for smooth-feeling skin.",benefits:["Smoothing","Glow support","Weekly polish"]},
{id:"hand-cream",name:"Grace Cloud Hand Cream",category:"Body Care",price:14,description:"Softening hand and nail cream for daily care.",benefits:["Hand care","Nail care","Travel friendly"]},
{id:"little-body-wash",name:"Little Grace Body Wash",category:"Kids",price:12,description:"Sensitive children’s body wash for gentle bath time.",benefits:["Sensitive care","Gentle cleanse","Kids range"]},
{id:"little-shampoo",name:"Little Aaliyah Shampoo",category:"Kids",price:13,description:"Mild kids shampoo for delicate hair and scalp.",benefits:["Mild formula","Kids haircare","Soft cleanse"]},
{id:"little-skin-cream",name:"Little Grace Skin Cream",category:"Kids",price:14,description:"Gentle kids moisturiser for sensitive daily routines.",benefits:["Moisturising","Sensitive care","Daily use"]},
{id:"toothbrush-set",name:"Grace Soft Toothbrush Set",category:"Kids",price:8,description:"Soft kids toothbrush set designed for gentle oral care.",benefits:["Soft bristles","Kids daily care","Gentle routine"]},
{id:"sensitive-towels",name:"Little Grace Sensitive Towels",category:"Kids",price:16,description:"Soft towels designed for delicate and sensitive skin.",benefits:["Soft touch","Sensitive skin","Family essentials"]}
];
