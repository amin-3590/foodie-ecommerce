'use client';

import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';

const Providers = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <ProgressBar
                height="3px"
                color="#ffbe33"
                options={{ showSpinner: true }}
                shallowRouting
            />
            {children}
        </>
    );
};

export default Providers;