const BLOCK_SELECTOR =
	'.wp-block-twohandslifted-flip-card-block-flip-card-block.flip-card-block';
const BACK_SELECTOR = '.wp-block-group.flip-card-back';
const INTERACTIVE_SELECTOR =
	'a, button, input, select, textarea, label, [role="button"]';
const BACK_CLICKABLE_SELECTOR = `${ BACK_SELECTOR } ${ INTERACTIVE_SELECTOR }`;
const MOBILE_QUERY = '(max-width: 781px)';

const initFlipCards = () => {
	const cards = Array.from( document.querySelectorAll( BLOCK_SELECTOR ) );

	if ( ! cards.length ) {
		return;
	}

	const mobileMediaQuery = window.matchMedia( MOBILE_QUERY );

	const syncMobileState = () => {
		const isMobile = mobileMediaQuery.matches;

		cards.forEach( ( card ) => {
			const hasBackClickable = !! card.querySelector( BACK_CLICKABLE_SELECTOR );
			card.classList.toggle(
				'is-mobile-tappable',
				isMobile && hasBackClickable
			);
		} );
	};

	syncMobileState();

	if ( mobileMediaQuery.addEventListener ) {
		mobileMediaQuery.addEventListener( 'change', syncMobileState );
	} else {
		mobileMediaQuery.addListener( syncMobileState );
	}

	cards.forEach( ( card ) => {
		card.addEventListener( 'click', ( event ) => {
			if ( ! mobileMediaQuery.matches ) {
				return;
			}

			if ( event.target.closest( INTERACTIVE_SELECTOR ) ) {
				return;
			}

			const backClickable = card.querySelector( BACK_CLICKABLE_SELECTOR );

			if ( ! backClickable ) {
				return;
			}

			event.preventDefault();
			backClickable.click();
		} );
	} );
};

if ( document.readyState === 'loading' ) {
	document.addEventListener( 'DOMContentLoaded', initFlipCards );
} else {
	initFlipCards();
}
