import { Form, Head, Link, usePage } from '@inertiajs/react';
import { Check, Copy, KeyRound } from 'lucide-react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useClipboard } from '@/hooks/use-clipboard';
import { timeAgo } from '@/lib/format';
import { destroy, index, store } from '@/routes/api-tokens';
import type { ApiToken } from '@/types';

type Props = {
    tokens: ApiToken[];
    abilities: string[];
};

export default function ApiTokens({ tokens, abilities }: Props) {
    const { flash } = usePage();
    const [copiedText, copy] = useClipboard();
    const plainText = typeof flash?.token === 'string' ? flash.token : null;

    return (
        <>
            <Head title="API tokens" />

            <h1 className="sr-only">API tokens</h1>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Create an API token"
                    description="Tokens let other apps and scripts call the API as you. Send one in the Authorization: Bearer header."
                />

                {plainText && (
                    <Alert>
                        <KeyRound />
                        <AlertTitle>Copy your new token now</AlertTitle>
                        <AlertDescription>
                            <p>For your security, it won't be shown again.</p>
                            <div className="mt-2 flex w-full items-center gap-2">
                                <code className="flex-1 truncate rounded bg-muted px-2 py-1 font-mono text-xs">
                                    {plainText}
                                </code>
                                <Button type="button" size="icon" variant="outline" onClick={() => copy(plainText)}>
                                    {copiedText === plainText ? <Check /> : <Copy />}
                                </Button>
                            </div>
                        </AlertDescription>
                    </Alert>
                )}

                <Form {...store.form()} options={{ preserveScroll: true }} resetOnSuccess className="space-y-6">
                    {({ errors, processing }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" name="name" placeholder="Deploy script" required />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label>Abilities</Label>
                                <div className="flex flex-wrap gap-4">
                                    {abilities.map((ability) => (
                                        <label key={ability} className="flex items-center gap-2 text-sm">
                                            <Checkbox
                                                name="abilities[]"
                                                value={ability}
                                                defaultChecked={ability === 'read'}
                                            />
                                            {ability}
                                        </label>
                                    ))}
                                </div>
                                <InputError message={errors.abilities} />
                            </div>

                            <Button disabled={processing}>Create token</Button>
                        </>
                    )}
                </Form>
            </div>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Your tokens"
                    description="Delete a token to stop it working right away."
                />

                {tokens.length === 0 ? (
                    <p className="text-sm text-muted-foreground">You don't have any tokens yet.</p>
                ) : (
                    <ul className="divide-y rounded-lg border">
                        {tokens.map((token) => (
                            <li key={token.id} className="flex items-center justify-between gap-4 p-4">
                                <div className="min-w-0 space-y-1">
                                    <p className="font-medium">{token.name}</p>
                                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                        {token.abilities.map((ability) => (
                                            <Badge key={ability} variant="secondary">
                                                {ability}
                                            </Badge>
                                        ))}
                                        <span>Last used {timeAgo(token.last_used_at).toLowerCase()}</span>
                                        {token.expires_at && <span>· Expires {timeAgo(token.expires_at)}</span>}
                                    </div>
                                </div>
                                <Button variant="ghost" size="sm" className="text-destructive" asChild>
                                    <Link
                                        href={destroy(token.id)}
                                        as="button"
                                        preserveScroll
                                        onBefore={() => confirm(`Delete the token “${token.name}”?`)}
                                    >
                                        Delete
                                    </Link>
                                </Button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
}

ApiTokens.layout = {
    breadcrumbs: [
        {
            title: 'API tokens',
            href: index(),
        },
    ],
};
