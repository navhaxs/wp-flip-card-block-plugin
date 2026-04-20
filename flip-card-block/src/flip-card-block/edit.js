/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';
import { PanelBody, RangeControl } from '@wordpress/components';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import {
	InnerBlocks,
	InspectorControls,
	useBlockProps,
} from '@wordpress/block-editor';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const { cornerRadius } = attributes;

	const blockProps = useBlockProps( {
		className: 'flip-card-block',
		style: {
			'--flip-card-radius': `${ cornerRadius }px`,
		},
	} );

	const template = [
		[
			'core/cover',
			{
				className: 'flip-card-front',
				lock: {
					move: true,
					remove: true,
				},
				dimRatio: 40,
				minHeight: 260,
				minHeightUnit: 'px',
				overlayColor: 'contrast',
				isDark: true,
			},
			[
				[
					'core/heading',
					{
						textAlign: 'center',
						level: 3,
						placeholder: __( 'Front title', 'flip-card-block' ),
					},
				],
			],
		],
		[
			'core/group',
			{
				className: 'flip-card-back',
				lock: {
					move: true,
					remove: true,
				},
				layout: {
					type: 'constrained',
				},
				style: {
					spacing: {
						padding: {
							top: '1.5rem',
							right: '1.5rem',
							bottom: '1.5rem',
							left: '1.5rem',
						},
					},
				},
			},
			[
				[
					'core/paragraph',
					{
						placeholder: __(
							'Add back-side content (text, buttons, lists, etc.)',
							'flip-card-block'
						),
					},
				],
			],
		],
	];

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Flip Card Settings', 'flip-card-block' ) }
					initialOpen={ true }
				>
					<RangeControl
						label={ __( 'Corner radius (px)', 'flip-card-block' ) }
						value={ cornerRadius }
						onChange={ ( value ) =>
							setAttributes( { cornerRadius: value ?? 0 } )
						}
						min={ 0 }
						max={ 48 }
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<div className="flip-card-inner">
					<InnerBlocks
						allowedBlocks={ [ 'core/cover', 'core/group' ] }
						template={ template }
						templateLock={ false }
					/>
				</div>
			</div>
		</>
	);
}
