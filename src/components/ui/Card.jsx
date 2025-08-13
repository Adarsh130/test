import React from 'react';
import { cn } from '../../utils/cn';

const Card = ({ children, className }) => {
	return (
		<div className={cn('glass rounded-xl p-6 shadow-xl', className)}>
			{children}
		</div>
	);
};

export default Card;
