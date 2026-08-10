import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';

import styles from './ArticleParamsForm.module.scss';
import clsx from 'clsx';
import {
	fontFamilyOptions,
	fontColors,
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { Select } from 'src/ui/select';
import { Text } from 'src/ui/text';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { useState, useRef, useEffect } from 'react';

interface ArticleParamsFormProps {
	defaultState: ArticleStateType;
	setArticleState: (value: ArticleStateType) => void;
}

export const ArticleParamsForm = ({
	defaultState,
	setArticleState,
}: ArticleParamsFormProps) => {
	const [formState, setFormState] = useState<ArticleStateType>({
		...defaultState,
	});

	const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

	const toggleForm = () => {
		setIsFormOpen((prev) => !prev);
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setArticleState({ ...formState });
	};

	const handleReset = (e: React.FormEvent) => {
		e.preventDefault();
		setArticleState({ ...defaultState });
		setFormState({ ...defaultState });
	};

	const asideRef = useRef<HTMLElement>(null);
	const arrowRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!isFormOpen) return;

		const handleClickOutside = (e: MouseEvent) => {
			const target = e.target as Node;
			const isClickInsideAside = asideRef.current?.contains(target);
			const isClickOnArrow = arrowRef.current?.contains(target);

			if (!isClickInsideAside && !isClickOnArrow) {
				setIsFormOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [isFormOpen]);

	return (
		<>
			<div ref={arrowRef}>
				<ArrowButton isOpen={isFormOpen} onClick={toggleForm} />
			</div>

			<aside
				ref={asideRef}
				className={clsx(styles.container, {
					[styles.container_open]: isFormOpen,
				})}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<Text as={'h2'} size={31} weight={800} uppercase>
						Задайте параметры
					</Text>
					<Select
						selected={formState.fontFamilyOption}
						options={fontFamilyOptions}
						title='шрифт'
						onChange={(value) =>
							setFormState({ ...formState, fontFamilyOption: value })
						}
					/>
					<RadioGroup
						name='font-size'
						options={fontSizeOptions}
						selected={formState.fontSizeOption}
						title='размер шрифта'
						onChange={(value) =>
							setFormState({ ...formState, fontSizeOption: value })
						}
					/>
					<Select
						selected={formState.fontColor}
						options={fontColors}
						title='цвет шрифта'
						onChange={(value) =>
							setFormState({ ...formState, fontColor: value })
						}
					/>
					<Separator />
					<Select
						selected={formState.backgroundColor}
						options={backgroundColors}
						title='цвет фона'
						onChange={(value) =>
							setFormState({ ...formState, backgroundColor: value })
						}
					/>
					<Select
						selected={formState.contentWidth}
						options={contentWidthArr}
						title='ширина контента'
						onChange={(value) =>
							setFormState({ ...formState, contentWidth: value })
						}
					/>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
