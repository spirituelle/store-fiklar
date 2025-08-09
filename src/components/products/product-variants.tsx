"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Attribute, CartItem, Product, Variation, ProductState, Values } from "@/lib/types"
import { ColorAttribute, DropdownAttribute, ImageOtherAttribute, RadioAttribute } from "./attributes-styles"
import React, { useEffect, useState } from "react"

interface ProductVariantsProps {
  variants: Variation[]
  product: Product
  selectedVariant: Variation | null
  attributes: Attribute[]
  onVariantChange: (variant: Variation) => void
}

export function ProductVariants({ product, variants, selectedVariant, onVariantChange }: ProductVariantsProps) {
  const [selectedOptions, setSelectedOptions] = useState<Values[]>([] as Values[]);
  const [soldOutAttributesIds, setSoldOutAttributesIds] = useState<number[]>([] as number[]);
  // const [selected, setSoldOutAttributesIds] = useState<number[]>([] as number[]);
    const [attributeValues, setAttributeValues] = useState<number[]>([] as number[]);
    const [selectedVariantIds, setSelectedVariantIds] = useState<number[]>([] as number[]);

  const setVariant = (variations: Variation[], value: Values) => {
    let tempSelected = selectedOptions;
    // setSoldOutAttributesIds((prev) => tempSoldOutAttributesIds);
    const index = tempSelected?.findIndex((item) => Number(item.attribute_id) === Number(value?.attribute_id));
    if (index === -1) {
      tempSelected.push({ id: Number(value?.id), attribute_id: Number(value?.attribute_id) } as Values);
      setSelectedOptions(tempSelected);
    } else {
      tempSelected[index].id = value?.id;
      setSelectedOptions(tempSelected);
    }
    console.log(tempSelected)

    variations?.forEach((variation) => {
      let attrValues = variation?.attribute_values?.map((attribute_value) => attribute_value?.id);
      let tempVariantIds = tempSelected?.map((variants) => variants?.id);
      setSelectedVariantIds(tempVariantIds)
      let doValuesMatch = attrValues.length === tempSelected.length && attrValues.every((value) => tempVariantIds.includes(value));
      if (doValuesMatch) {
        onVariantChange(variation)
      }

      if (variation?.stock_status == 'out_of_stock') {
        let tempSoldOutAttributesIds = [] as number[];

        variation?.attribute_values.filter((attr_value) => {
          if (attrValues.some((value) => tempVariantIds.includes(value))) {
            if (attrValues.every((value) => tempVariantIds.includes(value))) {
              tempSoldOutAttributesIds.push(attr_value.id);
              setSoldOutAttributesIds((prev) => [...tempSoldOutAttributesIds]);
            } else if (!tempVariantIds.includes(attr_value.id)) {
              tempSoldOutAttributesIds.push(attr_value.id);
              setSoldOutAttributesIds((prev) => [...tempSoldOutAttributesIds]);
            }
          } else if (attrValues.length == 1 && attrValues.includes(attr_value.id)) {
            tempSoldOutAttributesIds.push(attr_value.id);
            setSoldOutAttributesIds((prev) => [...tempSoldOutAttributesIds]);
          }
        });
      }
    });

    // Set Attribute Value
    // product?.attributes?.filter((attribute) => {
    //   attribute?.attribute_values?.filter((a_value) => {
    //     if (a_value.id == value.id) {
    //       attribute.selected_value = a_value.value;
    //     }
    //   });
    // });
  };

  
  const checkVariantAvailability = () => {
    const tempattributeValues: number[] = [];

    product?.variations?.forEach((variation) => {
      variation?.attribute_values?.filter((attribute_value) => {
        if (tempattributeValues?.indexOf(attribute_value?.id) === -1) tempattributeValues.push(attribute_value?.id)
      });
    });
    setAttributeValues(tempattributeValues);

    // Set First Variant Default
    for (const attribute of product?.attributes) {
      if (tempattributeValues?.length && attribute?.attribute_values?.length) {
        for (const value of attribute?.attribute_values) {
          if (tempattributeValues?.includes(value?.id)) {
            setVariant(product?.variations, value);
            break; // Break out of the inner loop after setting the first variant
          }
        }
      }
    }

  };

  useEffect(() => {
  let timer = setTimeout(() => {
    checkVariantAvailability();
    
  }, 0);
  return () => clearTimeout(timer);
}, []);

  const getAttributeValue = ( attId: number) => {
    const result = selectedVariant?.attribute_values?.find((att) => att.attribute_id === attId);
    if(result) return result.value
    return "name"
  }

return (
    <div className="space-y-4">
      {product?.attributes?.map((attribute, index) => (
        <div key={attribute.id} className="space-y-2">
          <h4 className="text-sm font-medium capitalize">
            {`${attribute.name} : `} 
             {/* {attribute?.selected_value} */}
             {getAttributeValue(attribute.id)}
              {/* { selectedVariant.attribute_values ?  
              `${selectedVariant.attribute_values.map((elem)=> elem.value )}` : 
              ` ${variants[0].attribute_values.map((elem)=> elem.value )}`
              } */}
          </h4>

            { attribute.style === "color" ?(
              <ColorAttribute attributeValues={attributeValues} attribute={attribute} selectedVariantIds={selectedVariantIds} setVariant={setVariant} soldOutAttributesIds={soldOutAttributesIds} i={index} product={product} /> 
            ) :  attribute?.style == 'dropdown' ? (
              <DropdownAttribute attributeValues={attributeValues} attribute={attribute} selectedVariantIds={selectedVariantIds} setVariant={setVariant} soldOutAttributesIds={soldOutAttributesIds} i={index} product={product} />
            ):  attribute?.style == 'radio' ? ( 
            <RadioAttribute attributeValues={attributeValues} attribute={attribute} selectedVariantIds={selectedVariantIds} setVariant={setVariant} soldOutAttributesIds={soldOutAttributesIds} i={index} product={product} />
            ) : (
              <ImageOtherAttribute attributeValues={attributeValues} attribute={attribute} selectedVariantIds={selectedVariantIds} setVariant={setVariant} soldOutAttributesIds={soldOutAttributesIds} i={index} product={product}  />
            )
               
            }
           
        </div>
      ))}
    </div>
  )
}
