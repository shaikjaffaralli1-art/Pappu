import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import { CURATED_PHOTOS } from '../data/curatedPhotos';
import { BIRTHDAY_WISHES } from '../data/wishes';

describe("Pappu's Universe — Full Interactive Suite", () => {
  it('completes the full user journey with curated framed photos, no upload controls, letter, wishes, music, and replay', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => { });

    render(<App />);

    // 1. Welcome Screen
    expect(screen.getByText('HEY PAPPU! 🎀')).toBeInTheDocument();
    expect(screen.getByText(/1st December 2003/i)).toBeInTheDocument();
    expect(
      screen.getByText('A little 1st December birthday surprise has been created just for you...')
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /OPEN YOUR SURPRISE/i }));

    await waitFor(
      () => {
        expect(screen.getByText('SARTHA PRAPOORNA')).toBeInTheDocument();
      },
      { timeout: 2500 }
    );

    // 2. Hero Celebration
    expect(screen.getByText('HAPPY BIRTHDAY')).toBeInTheDocument();
    expect(screen.getByText('Today is your special day, Pappu! 🌸')).toBeInTheDocument();
    expect(screen.getByText(/Born 1st December 2003/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'MAKE A WISH ✨' }));
    expect(screen.getByRole('status')).toHaveTextContent(/1st December birthday wish has been sent/i);

    fireEvent.click(screen.getByRole('button', { name: /relight candles/i }));
    expect(
      screen.getByText(/Tap the cake or click "MAKE A WISH ✨" to celebrate!/i)
    ).toBeInTheDocument();

    // 3. Curated Framed Photo Gallery (all 15 photos, zero upload/edit buttons)
    expect(CURATED_PHOTOS).toHaveLength(15);
    expect(screen.queryByRole('button', { name: /Upload Photo/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Manage Photos/i })).not.toBeInTheDocument();

    expect(screen.getByText('Beautiful Memories ❤️')).toBeInTheDocument();
    expect(screen.getByText('Always Smiling 😊')).toBeInTheDocument();
    expect(screen.getByText('Unforgettable Moments ✨')).toBeInTheDocument();
    expect(screen.getByText('Simply Amazing 🌸')).toBeInTheDocument();
    expect(screen.getByText('Forever Awesome 🎀')).toBeInTheDocument();

    // Category filter check (scoped to Gallery)
    const gallerySection = document.getElementById('gallery');
    fireEvent.click(screen.getByRole('tab', { name: /Celebration/i }));
    expect(within(gallerySection).getByText('Birthday Joy & Sweetest Smiles 🎂')).toBeInTheDocument();
    expect(within(gallerySection).queryByText('Royal Heritage')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /All 15 Memories/i }));
    expect(gallerySection.querySelectorAll('.polaroid-card')).toHaveLength(15);

    // Lightbox open, next, close
    fireEvent.click(screen.getByAltText('Birthday Joy & Sweetest Smiles 🎂'));
    expect(screen.getByRole('dialog', { name: /Fullscreen photo viewer/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next/i }));
    fireEvent.click(screen.getByRole('button', { name: /Close photo viewer/i }));

    // 4. Friendship Memory Timeline (5 chapters + custom framed photos + lightbox)
    expect(screen.getByText('LITTLE MOMENTS, BEAUTIFUL MEMORIES')).toBeInTheDocument();
    expect(screen.getByText('Special Moments')).toBeInTheDocument();
    expect(screen.getByText('Funny Memories')).toBeInTheDocument();
    expect(screen.getByText('Happy Times')).toBeInTheDocument();
    expect(screen.getByText('Beautiful Friendship')).toBeInTheDocument();
    expect(screen.getByText('Future Wishes')).toBeInTheDocument();

    expect(screen.getByText('Royal Palace Magic ✨')).toBeInTheDocument();
    expect(screen.getByText('Giggles & Sweet Mirror Snaps 💛')).toBeInTheDocument();
    expect(screen.getByText('Cake, Roses & Pure Happiness 🎂')).toBeInTheDocument();
    expect(screen.getByText('Warm Smiles & Bright Blooms 🌸')).toBeInTheDocument();
    expect(screen.getByText('Blessings & Bright Horizons 🌷')).toBeInTheDocument();

    fireEvent.click(screen.getByAltText('Royal Palace Magic ✨'));
    expect(screen.getByRole('dialog', { name: /Timeline photo viewer/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close timeline photo viewer/i }));

    // 5. Special Birthday Letter
    fireEvent.click(screen.getByRole('button', { name: /Open birthday letter envelope/i }));
    await waitFor(() => {
      expect(screen.getByText(/Opened With Friendship/i)).toBeInTheDocument();
    });
    const revealBtn = screen.queryByRole('button', { name: /Reveal Full Letter/i });
    if (revealBtn) fireEvent.click(revealBtn);
    expect(screen.getByText(/Some people make ordinary moments feel special/i)).toBeInTheDocument();

    // 6. Surprise Cards
    fireEvent.click(screen.getByRole('button', { name: 'Reveal Compliment' }));
    fireEvent.click(screen.getByRole('button', { name: 'Open Wish' }));
    fireEvent.click(screen.getByRole('button', { name: 'Trigger Magic' }));
    expect(screen.getByText(/sky full of celebration confetti/i)).toBeInTheDocument();

    // 7. Wish Generator
    expect(BIRTHDAY_WISHES.length).toBeGreaterThanOrEqual(20);
    const initialWishText = document.querySelector('.wish-quote')?.textContent;
    fireEvent.click(screen.getByRole('button', { name: /GIVE ME ANOTHER WISH/i }));
    await waitFor(() => {
      expect(document.querySelector('.wish-quote')?.textContent).not.toBe(initialWishText);
    });

    // 8. Music Player & Mobile Drawer
    fireEvent.click(screen.getByRole('button', { name: /Open music volume and track settings/i }));
    const slider = screen.getByRole('slider');
    fireEvent.change(slider, { target: { value: '0.8' } });
    expect(screen.getByText('80%')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Mute music/i }));
    expect(screen.getByText('Muted')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Open navigation menu/i }));
    const mobileMenu = screen.getByRole('dialog', { name: /Mobile section menu/i });
    expect(mobileMenu).toBeInTheDocument();
    fireEvent.click(within(mobileMenu).getByRole('button', { name: 'Gallery' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Mobile section menu/i })).not.toBeInTheDocument();
    });

    // 9. Grand Finale & Replay
    expect(screen.getByText('DEAR PAPPU...')).toBeInTheDocument();
    expect(screen.getByText('YOU ARE AMAZING!')).toBeInTheDocument();
    expect(screen.getByText('HAPPY BIRTHDAY, SARTHA PRAPOORNA! 🎂')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /EXPERIENCE THE SURPRISE AGAIN/i }));
    await waitFor(() => {
      expect(screen.getByText('HEY PAPPU! 🎀')).toBeInTheDocument();
    });

    expect(consoleErrorSpy).not.toHaveBeenCalled();
    consoleErrorSpy.mockRestore();
  });
});
