import { ChangeDetectionStrategy, Component } from '@angular/core';

interface EventItem {
  tag: string;
  title: string;
  date: string;
  description: string;
  image: { src: string; alt: string };
  ticketUrl: string;
}

const TICKETS_URL = 'https://www.quicket.co.za/organisers/83793-blomas-hub';

@Component({
  selector: 'app-newsletter',
  templateUrl: './newsletter.html',
  styleUrl: './newsletter.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Newsletter {
  protected readonly events: EventItem[] = [
    {
      tag: 'Featured Event',
      title: 'Kitchen Party',
      date: 'Saturday, July 19 • 6:00 PM - Midnight',
      description:
        'We chilled vibes, good food, and great music. Join us for an unforgettable night of culinary delights and live entertainment.',
      image: { src: '/photos/Kitchen_party.png', alt: 'Kitchen Party' },
      ticketUrl: TICKETS_URL,
    },
    {
      tag: 'Coming Soon',
      title: 'Summer Time Fiesta',
      date: 'Saturday, August 9 • 12:00 PM - 10:00 PM',
      description:
        'Celebrate summer with tropical cocktails, live DJs, dancing, food stalls, beach-themed activities, and spectacular sunset entertainment.',
      image: {
        src: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
        alt: 'Summer Fiesta',
      },
      ticketUrl: TICKETS_URL,
    },
  ];
}