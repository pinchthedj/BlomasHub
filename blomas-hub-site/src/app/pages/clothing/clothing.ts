import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CarouselImage, ProductCarousel } from './product-carousel/product-carousel';

interface Product {
  name: string;
  description: string;
  images: CarouselImage[];
}

@Component({
  selector: 'app-clothing',
  imports: [ProductCarousel],
  templateUrl: './clothing.html',
  styleUrl: './clothing.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Clothing {
  protected readonly shopUrl = 'https://www.quicket.co.za/organisers/83793-blomas-hub';

  protected readonly products: Product[] = [
    {
      name: 'The BH Hoodie',
      description: 'Comfortable and stylish hoodie for all seasons.',
      images: [
        { src: '/clothes/hoody.png', alt: 'Classic hoodie with the Blomas Hub logo in black.' },
        { src: '/clothes/hoody1.png', alt: 'Classic hoodie with the Blomas Hub logo in red.' },
      ],
    },
    {
      name: 'Blomas Hub T-Shirt',
      description: 'Classic t-shirt with the Blomas Hub logo.',
      images: [1, 2, 3, 4, 6, 5, 7, 8].map((n, i) => ({
        src: `/clothes/shirt${n}.png`,
        alt: `Blomas Hub T-shirt, design ${i + 1}`,
      })),
    },
    {
      name: 'Blomas Hub Head Wear',
      description: 'Stylish cap to complete your look.',
      images: [
        { src: '/clothes/bennie.png', alt: 'Blomas Hub bennie' },
        { src: '/clothes/shiny_bennie.png', alt: 'Blomas Hub shiny bennie' },
        { src: '/clothes/skully.png', alt: 'Blomas Hub skully' },
      ],
    },
  ];
}