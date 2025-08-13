import React from 'react';
import { cn } from '../../utils/cn';

const variants = {
	primary: 'bg-primary-600 hover:bg-primary-700 text-white',
	secondary: 'bg-dark-700 hover:bg-dark-600 text-white',
	ghost: 'bg-transparent hover:bg-dark-700/40 text-white',
};

const sizes = {
	sm: 'px-3 py-1.5 text-sm',
	md: 'px-4 py-2 text-sm',
	lg: 'px-5 py-2.5 text-base',
};

const Button = ({
	as: Comp = 'button',
	variant = 'primary',
	size = 'md',
	className,
	children,
	...props
}) => {
	return (
		<Comp
			className={cn(
				'rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500',
				variants[variant],
				sizes[size],
				className
			)}
			{...props}
		>
			{children}
		</Comp>
	);
};

export default Button;
