import React from 'react';
import { SignedIn, SignedOut, RedirectToSignIn, ClerkLoaded, ClerkLoading } from '@clerk/clerk-react';
import LoadingSkeleton from './LoadingSkeleton';

const ProtectedRoute = ({ children }) => {
	return (
		<>
			<ClerkLoading>
				<LoadingSkeleton />
			</ClerkLoading>
			<ClerkLoaded>
			<SignedIn>
				{children}
			</SignedIn>
			<SignedOut>
				<RedirectToSignIn signInUrl="/login" afterSignInUrl="/dashboard" />
			</SignedOut>
			</ClerkLoaded>
		</>
	);
};

export default ProtectedRoute;
