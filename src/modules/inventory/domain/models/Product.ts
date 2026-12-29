import type { ProductType } from '@/types';
import type { ProductPresentation } from './ProductPresentation.ts'

export class Product {
  public id: string
  public sku: string
  public barCode: string
  public productName: string
  public productDescription: string
  public category: string
  public laboratory: string | null | undefined
  public productPresentations: ProductPresentation[]
  public prescriptionRequired: boolean
  public controlledSubstance: boolean
  public laboratoryId: string | null
  public brandId: string | null
  public sanitaryRegistration: string
  public reorderLevel: number

  constructor(productData: ProductType) {
    this.id = productData.id || ''
    this.sku = productData.sku
    this.barCode = productData.barCode
    this.productName = productData.productName
    this.productDescription = productData.productDescription
    this.category = productData.category
    this.laboratory = productData.laboratory
    this.productPresentations = !Array.isArray(productData.productPresentations)
      ? []
      : productData.productPresentations.map((item) => ({
          presentationTypeName: item?.presentationTypeName ?? '',
          presentationDesc: item?.presentationDesc ?? '',
        }))
    this.prescriptionRequired = productData.prescriptionRequired
    this.controlledSubstance = productData.controlledSubstance
    this.laboratoryId = productData.laboratoryId ?? null
    this.brandId = productData.brandId
    this.sanitaryRegistration = productData.sanitaryRegistration
    this.reorderLevel = productData.reorderLevel
  }

  toDTO() {
    return {
      sku: this.sku,
      barCode: this.barCode,
      productName: this.productName,
      productDescription: this.productDescription,
      category: this.category,
      laboratory: this.laboratory,
      productPresentations: this.productPresentations,
      prescriptionRequired: this.prescriptionRequired,
      controlledSubstance: this.controlledSubstance,
      laboratoryId: this.laboratoryId,
      brandId: this.brandId,
      sanitaryRegistration: this.sanitaryRegistration,
      reorderLevel: this.reorderLevel,
    }
  }
}
