type VariantValue = string | number | boolean;
type FormattedValue = string | number | boolean | undefined;

function formatValue(input: VariantValue): FormattedValue {
  if (typeof input === "string") {
    let upperCaseText = "";
    for (let i = 0; i < input.length; i++) {
      upperCaseText += input[i].toUpperCase();
    }
    return upperCaseText;
  }

  if (typeof input === "number") {
    return input * 10;
  }

  if (typeof input === "boolean") {
    return input ? false : true;
  }

  return undefined;
}

function getLength(
  data: string | (string | number | boolean)[]
): number | undefined {
  if (typeof data === "string") {
    return data.length;
  }

  if (Array.isArray(data)) {
    let count = 0;
    for (let i = 0; i < data.length; i++) {
      count++;
    }
    return count;
  }

  return undefined;
}

class Person {
  fullName: string;
  years: number;

  constructor(fullName: string, years: number) {
    this.fullName = fullName;
    this.years = years;
  }

  getDetails(): string {
    return `Name: ${this.fullName}, Age: ${this.years}`;
  }
}

type RatedItem = {
  title: string;
  rating: number;
};

function filterByRating(list: RatedItem[]): RatedItem[] {
  const output: RatedItem[] = [];

  for (let i = 0; i < list.length; i++) {
    if (list[i].rating >= 4) {
      output[output.length] = list[i];
    }
  }

  return output;
}

type UserProfile = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

function filterActiveUsers(profiles: UserProfile[]): UserProfile[] {
  const activeProfiles: UserProfile[] = [];

  for (let i = 0; i < profiles.length; i++) {
    if (profiles[i].isActive === true) {
      activeProfiles[activeProfiles.length] = profiles[i];
    }
  }

  return activeProfiles;
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): string {
  const availabilityText = book.isAvailable ? "Yes" : "No";
  return `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availabilityText}`;
}

type MixedValue = string | number | boolean;

function getUniqueValues(
  firstArray: MixedValue[],
  secondArray: MixedValue[]
): MixedValue[] {
  const combined: MixedValue[] = [];
  let size = 0;

  for (let i = 0; i < firstArray.length; i++) {
    combined[size] = firstArray[i];
    size++;
  }

  for (let i = 0; i < secondArray.length; i++) {
    let exists = false;

    for (let j = 0; j < size; j++) {
      if (combined[j] === secondArray[i]) {
        exists = true;
        break;
      }
    }

    if (!exists) {
      combined[size] = secondArray[i];
      size++;
    }
  }

  return combined;
}

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

function calculateTotalPrice(products: Product[]): number {
  let grandTotal = 0;

  for (let i = 0; i < products.length; i++) {
    const productPrice = products[i].price;
    const productQuantity = products[i].quantity;
    const appliedDiscount = products[i].discount ?? 0;

    const initialAmount = productPrice * productQuantity;

    let finalAmount = initialAmount;

    if (appliedDiscount >= 0 && appliedDiscount <= 100) {
      finalAmount = initialAmount - (initialAmount * appliedDiscount) / 100;
    }

    grandTotal += finalAmount;
  }

  return grandTotal;
}
