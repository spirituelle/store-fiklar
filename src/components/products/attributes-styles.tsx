import { Attribute, Product, ProductState, Values, Variation } from "@/lib/types"
import { Fragment, useState } from 'react';
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export interface TypeAttributeStyle{
    attributeValues: number[]
    selectedVariantIds: number[]
    attribute: Attribute
    // variants: Variation[]
    product: Product
    soldOutAttributesIds: number[]
    i: number
    // handleVariantSelect: (variant: Variation) => void
    setVariant: (variants: Variation[], value: Values) => void
}

    const doesMatch = (attribute: Attribute, productVariation: Variation) => {
  // First, get the IDs of all possible attribute values for the given attribute.
  // We use a Set for efficient lookups.
  const possibleValueIds = new Set(
    attribute.attribute_values.map(val => val.id)
  );

  // Then, check if every attribute value in the product variation
  // exists in our set of possible value IDs.
  const allVariationValuesMatch = productVariation.attribute_values.some((variationValue) =>{
        console.log(variationValue.id, possibleValueIds.has(variationValue.id))
     return possibleValueIds.has(variationValue.id)
  
    });
  console.log(allVariationValuesMatch)
  return allVariationValuesMatch;
};
export function ColorAttribute({attributeValues, attribute,  product, selectedVariantIds, soldOutAttributesIds, setVariant}: TypeAttributeStyle){

    return (
         <div className="flex gap-2">
      {attribute?.attribute_values?.map((value, index) => (
        <Fragment key={index}>
          {attributeValues?.includes(value?.id) ? (
           
              <Tooltip>
                <TooltipTrigger asChild>
                    <Button disabled={soldOutAttributesIds.includes(value.id)} className={`rounded-full ${selectedVariantIds?.includes(value.id) && "border-1" }`} id={value?.value} onClick={() => setVariant(product?.variations, value) } size="icon" variant="ghost"> 
                        <span className="sr-only" /> 
                        <span style={{ backgroundColor: value.hex_color ?? "#000"}} className="w-6 h-6 rounded-full" /> 
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p> {value.value} </p>
                </TooltipContent>
                </Tooltip>
          ) : null}
        </Fragment>
      ))}
    </div>
    )
}

export function DropdownAttribute({attributeValues, attribute, i, product, selectedVariantIds, soldOutAttributesIds, setVariant}: TypeAttributeStyle){

    return (
         <div className="flex flex-wrap gap-2">
            {
                attribute?.attribute_values.map((variant) => (
                     <Fragment key={variant.id}>
                        {
                           attributeValues?.includes(variant?.id) && 
                            <Button
                                key={variant.name}
                                variant={ selectedVariantIds?.includes(variant?.id) ? "default" : "outline"}
                                size="sm"
                                onClick={(e) => setVariant(product?.variations, variant )}
                                className="min-w-[3rem]"
                            >
                                {variant.value}
                            </Button>
                        }

                     </Fragment>
                ))
            }
        </div>
    )
}

export function RadioAttribute({attributeValues, attribute, i, product, selectedVariantIds, soldOutAttributesIds, setVariant}: TypeAttributeStyle){

    return (
        <div className="flex flex-wrap gap-2">
            {
                attribute?.attribute_values.map((variant) => (
                     <Fragment key={variant.id}>
                        {
                           attributeValues?.includes(variant?.id) && 
                            <Button
                                key={variant.name}
                                variant={ selectedVariantIds?.includes(variant?.id) ? "default" : "outline"}
                                size="sm"
                                onClick={(e) => setVariant(product?.variations, variant )}
                                className="min-w-[3rem]"
                            >
                                {variant.value}
                            </Button>
                        }

                     </Fragment>
                ))
            }
        </div>
    )
}

export function ImageOtherAttribute({attributeValues, attribute, i, product, selectedVariantIds, soldOutAttributesIds, setVariant}: TypeAttributeStyle){

    return (
        <div className="flex flex-wrap gap-2">
            {
                attribute?.attribute_values.map((variant) => (
                     <Fragment key={variant.id}>
                        {
                           attributeValues?.includes(variant?.id) && 
                            <Button
                                key={variant.name}
                                variant={ selectedVariantIds?.includes(variant?.id) ? "default" : "outline"}
                                size="sm"
                                disabled={soldOutAttributesIds?.includes(variant.id)}
                                onClick={(e) => setVariant(product?.variations, variant )}
                                className="min-w-[3rem]"
                            >
                                {variant.value}
                            </Button>
                        }

                     </Fragment>
                ))
            }
        </div>
    )
}

