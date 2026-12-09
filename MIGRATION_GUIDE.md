# Styling Migration Guide

This guide provides step-by-step instructions for migrating from hard-coded CSS patterns to the unified design system.

## Table of Contents

1. [Design Tokens Overview](#design-tokens-overview)
2. [Component Migration Patterns](#component-migration-patterns)
3. [Before/After Examples](#beforeafter-examples)
4. [Step-by-Step Migration](#step-by-step-migration)

---

## Design Tokens Overview

The design system is centralized in `styles/design-tokens.ts` and includes:

- **Typography**: Font sizes, weights, line heights, and heading styles
- **Colors**: Semantic color tokens (primary, secondary, gold, etc.)
- **Spacing**: Standardized spacing scale (4px base unit)
- **Border Radius**: Consistent border radius values
- **Shadows**: Elevation levels
- **Component Tokens**: Pre-defined patterns for buttons, cards, inputs, icons

---

## Component Migration Patterns

### 1. Heading Elements → Title Component

**Before:**
```tsx
<h2 className="mb-8 text-center text-4xl font-bold md:text-5xl">
  {t.about.title}
</h2>
```

**After:**
```tsx
import { Title } from '@/components/ui/Title'

<Title level={2} align="center">
  {t.about.title}
</Title>
```

**Benefits:**
- Consistent typography across all headings
- Automatic responsive sizing
- Built-in gradient styling for primary variant
- Type-safe level prop (1-6)

---

### 2. Gold Buttons → Button Component with Gold Variant

**Before:**
```tsx
<Button
  className="bg-gold px-8 py-6 text-lg font-semibold text-white transition-all hover:scale-105 hover:bg-gold-deep hover:shadow-xl"
>
  {t.hero.cta}
</Button>
```

**After:**
```tsx
import { Button } from '@/components/ui/button'

<Button variant="gold" size="xl">
  {t.hero.cta}
</Button>
```

**Benefits:**
- Consistent button styling
- Pre-configured hover states
- Size variants (sm, md, lg, xl)
- Type-safe variant prop

---

### 3. Icon Containers → IconContainer Component

**Before:**
```tsx
<div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-gold/10 transition-colors group-hover:bg-gold">
  <Icon className="h-7 w-7 text-gold transition-colors group-hover:text-white" />
</div>
```

**After:**
```tsx
import { IconContainer } from '@/components/ui/IconContainer'

<IconContainer size="lg" variant="square" interactive className="mb-4">
  <Icon className="h-7 w-7 text-gold transition-colors group-hover:text-white" />
</IconContainer>
```

**Benefits:**
- Consistent icon container sizing
- Pre-configured hover states
- Size variants (sm, md, lg, xl, 2xl)
- Variant options (square, circular)
- Ring variants for decorative borders

---

### 4. Card Patterns → Card Component

**Before:**
```tsx
<div className="rounded-xl border border-border bg-card p-8 shadow-sm">
  {/* content */}
</div>
```

**After:**
```tsx
import { Card, CardContent } from '@/components/ui/card'

<Card className="p-8">
  <CardContent>
    {/* content */}
  </CardContent>
</Card>
```

**Benefits:**
- Consistent card styling
- Semantic structure (CardHeader, CardContent, CardFooter)
- Built-in spacing and borders
- Shadow variants

---

### 5. Arbitrary Values → Design Tokens

**Before:**
```tsx
<div className="min-h-[calc(100vh-10rem)]">
  {/* content */}
</div>
```

**After:**
```tsx
<div className="min-h-section">
  {/* content */}
</div>
```

**Note:** Add custom values to `tailwind.config.ts`:
```ts
minHeight: {
  'section': 'calc(100vh - 10rem)',
}
```

---

### 6. Inline Styles → CSS Variables or Tailwind Classes

**Before:**
```tsx
<Image
  src="/logo.svg"
  alt="Logo"
  style={{ maxWidth: "200px" }}
/>
```

**After:**
```tsx
<Image
  src="/logo.svg"
  alt="Logo"
  className="max-w-xs"
/>
```

**For Dynamic Values:**
```tsx
// Before
<div style={{ animationDelay: `${index * 50}ms` }}>

// After
<div 
  style={{'--delay': index * 50} as React.CSSProperties}
  className="[animation-delay:calc(var(--delay)*1ms)]"
>
```

---

## Before/After Examples

### Example 1: Hero Section

**Before:**
```tsx
<section id="home" className="relative min-h-screen bg-gradient-to-b from-surface to-background px-4 py-20">
  <div className="container mx-auto flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center text-center">
    <div className="mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-gold/10 ring-2 ring-gold/30 animate-glow">
      <Image src="/logo-icon-gold.svg" alt="Logo" width={80} height={80} className="h-20 w-20 drop-shadow-gold" />
    </div>
    <h1 className="mb-4 text-balance text-5xl font-bold bg-gradient-to-r from-gold via-gold-deep to-gold bg-clip-text text-transparent md:text-6xl lg:text-7xl">
      {t.hero.title}
    </h1>
    <p className="mb-8 max-w-3xl text-pretty text-xl leading-relaxed text-muted-foreground md:text-2xl">
      {t.hero.subtitle}
    </p>
    <Link href="#contact">
      <Button className="bg-gold px-8 py-6 text-lg font-semibold text-white transition-all hover:scale-105 hover:bg-gold-deep hover:shadow-xl">
        {t.hero.cta}
      </Button>
    </Link>
  </div>
</section>
```

**After:**
```tsx
import { Title } from '@/components/ui/Title'
import { Button } from '@/components/ui/button'
import { IconContainer } from '@/components/ui/IconContainer'

<section id="home" className="relative min-h-screen bg-gradient-to-b from-surface to-background px-4 py-20">
  <div className="container mx-auto flex min-h-section flex-col items-center justify-center text-center">
    <IconContainer size="2xl" variant="circular" ring="sm" className="mb-8 animate-glow">
      <Image src="/logo-icon-gold.svg" alt="Logo" width={80} height={80} className="h-20 w-20 drop-shadow-gold" />
    </IconContainer>
    <Title level={1} variant="hero" align="center" className="mb-4">
      {t.hero.title}
    </Title>
    <p className="mb-8 max-w-3xl text-pretty text-xl leading-relaxed text-muted-foreground md:text-2xl">
      {t.hero.subtitle}
    </p>
    <Link href="#contact">
      <Button variant="gold" size="xl">
        {t.hero.cta}
      </Button>
    </Link>
  </div>
</section>
```

---

### Example 2: Services Section

**Before:**
```tsx
<section id="services" className="min-h-screen bg-background px-4 py-20">
  <div className="container mx-auto max-w-7xl">
    <h2 className="mb-16 text-center text-4xl font-bold md:text-5xl">{t.services.title}</h2>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map(({ icon: Icon, key }) => (
        <div key={key} className="group rounded-xl border border-border bg-card p-8 shadow-sm transition-all hover:scale-105 hover:shadow-xl">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-gold/10 transition-colors group-hover:bg-gold">
            <Icon className="h-7 w-7 text-gold transition-colors group-hover:text-white" />
          </div>
          <h3 className="mb-3 text-start text-xl font-bold">{t.services[key].title}</h3>
          <p className="mb-4 text-start leading-relaxed text-muted-foreground">{t.services[key].description}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

**After:**
```tsx
import { Title } from '@/components/ui/Title'
import { Card, CardContent } from '@/components/ui/card'
import { IconContainer } from '@/components/ui/IconContainer'

<section id="services" className="min-h-screen bg-background px-4 py-20">
  <div className="container mx-auto max-w-7xl">
    <Title level={2} align="center" className="mb-16">
      {t.services.title}
    </Title>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map(({ icon: Icon, key }) => (
        <Card key={key} className="group p-8 transition-all hover:scale-105 hover:shadow-xl">
          <CardContent>
            <IconContainer size="lg" variant="square" interactive className="mb-4">
              <Icon className="h-7 w-7 text-gold transition-colors group-hover:text-white" />
            </IconContainer>
            <Title level={4} align="left" className="mb-3">
              {t.services[key].title}
            </Title>
            <p className="mb-4 text-start leading-relaxed text-muted-foreground">
              {t.services[key].description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>
```

---

### Example 3: Contact Form

**Before:**
```tsx
<div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
  <h3 className="mb-6 text-start text-2xl font-semibold">{t.contact.form.title}</h3>
  <form className="space-y-6">
    <div>
      <label htmlFor="name" className="mb-2 block text-start text-sm font-medium">
        {t.contact.form.name}
      </label>
      <Input id="name" className="w-full" />
    </div>
    <Button
      type="submit"
      className="w-full bg-gold px-8 py-6 text-lg font-semibold text-white transition-all hover:scale-105 hover:bg-gold-deep hover:shadow-xl"
    >
      {t.contact.form.submit}
    </Button>
  </form>
</div>
```

**After:**
```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Title } from '@/components/ui/Title'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

<Card className="p-8 shadow-lg">
  <CardHeader>
    <CardTitle>
      <Title level={3} align="left" className="mb-6">
        {t.contact.form.title}
      </Title>
    </CardTitle>
  </CardHeader>
  <CardContent>
    <form className="space-y-6">
      <div>
        <Label htmlFor="name" className="mb-2 block text-start">
          {t.contact.form.name}
        </Label>
        <Input id="name" className="w-full" />
      </div>
      <Button type="submit" variant="gold" size="xl" className="w-full">
        {t.contact.form.submit}
      </Button>
    </form>
  </CardContent>
</Card>
```

---

## Step-by-Step Migration

### Phase 1: Install Design System (✅ Complete)

1. ✅ Design tokens created (`styles/design-tokens.ts`)
2. ✅ Title component created (`components/ui/Title.tsx`)
3. ✅ IconContainer component created (`components/ui/IconContainer.tsx`)
4. ✅ Button component enhanced (`components/ui/button.tsx`)
5. ✅ Tailwind config created (`tailwind.config.ts`)

### Phase 2: Migrate Section Components

**Priority Order:**
1. Hero Section (`components/sections/hero-section.tsx`)
2. About Section (`components/sections/about-section.tsx`)
3. Services Section (`components/sections/services-section.tsx`)
4. Philosophy Section (`components/sections/philosophy-section.tsx`)
5. Contact Section (`components/sections/contact-section.tsx`)
6. Team Section (`components/sections/team-section.tsx`)
7. Accreditations Section (`components/sections/accreditations-section.tsx`)

**For Each Section:**
1. Replace all `<h1>`, `<h2>`, `<h3>`, etc. with `<Title>` component
2. Replace gold button classes with `<Button variant="gold" size="xl">`
3. Replace icon containers with `<IconContainer>` component
4. Replace card divs with `<Card>` component
5. Remove arbitrary values, use design tokens
6. Remove inline styles, use Tailwind classes or CSS variables

### Phase 3: Migrate Other Components

1. Sticky Header (`components/sticky-header.tsx`)
   - Replace logo dimensions with aspect ratio or standard height
   - Use CSS variables for dynamic animation delay

2. Footer (`components/footer.tsx`)
   - Replace inline maxWidth style with Tailwind class
   - Use Title component for headings

3. Language Switcher (`components/language-switcher.tsx`)
   - Remove custom height override
   - Use standard width classes

### Phase 4: Clean Up Global Styles

1. Review `app/globals.css`
   - Ensure base heading styles work with Title component
   - Move custom utilities to design tokens if needed
   - Document any remaining custom utilities

### Phase 5: Testing & Validation

1. Visual regression testing
2. Responsive design testing
3. Dark mode testing
4. RTL (Arabic) language testing
5. TypeScript type checking

---

## Common Patterns Reference

### Heading Levels

| Level | Use Case | Example |
|-------|----------|---------|
| 1 | Hero titles | `<Title level={1} variant="hero">` |
| 2 | Section titles | `<Title level={2} align="center">` |
| 3 | Subsection titles | `<Title level={3}>` |
| 4 | Card titles | `<Title level={4}>` |
| 5 | Small headings | `<Title level={5}>` |
| 6 | Smallest headings | `<Title level={6}>` |

### Button Variants

| Variant | Use Case |
|---------|----------|
| `default` | Primary actions |
| `gold` | CTA buttons, hero buttons |
| `outline` | Secondary actions |
| `ghost` | Tertiary actions |
| `destructive` | Delete/danger actions |

### Icon Container Sizes

| Size | Dimensions | Use Case |
|------|------------|----------|
| `sm` | 40x40px | Small icons |
| `md` | 48x48px | Default icons |
| `lg` | 56x56px | Service icons |
| `xl` | 64x64px | Large icons |
| `2xl` | 128x128px | Hero/feature icons |

---

## Enforcement Rules

1. **No Arbitrary Values**: Use design tokens or standard Tailwind classes
2. **No Inline Styles**: Use CSS variables for dynamic values, Tailwind for static
3. **No Repeated Patterns**: Extract to components after 3+ uses
4. **Type Safety**: Use TypeScript types for all component props
5. **Consistent Spacing**: Use standard Tailwind spacing scale (4px base)

---

## Troubleshooting

### Issue: Title component spacing conflicts with base styles

**Solution:** The Title component includes its own margin-bottom. If you need custom spacing, use the `className` prop:
```tsx
<Title level={2} className="mb-16">Custom spacing</Title>
```

### Issue: IconContainer doesn't match existing design

**Solution:** Use the `className` prop to override or extend styles:
```tsx
<IconContainer size="lg" className="custom-class">
```

### Issue: Button gold variant doesn't match existing gold buttons

**Solution:** The gold variant includes hover effects. If you need different behavior, create a custom variant or use className:
```tsx
<Button variant="gold" className="custom-hover-class">
```

---

## Next Steps

1. Review this guide with the team
2. Start migration with Hero Section (highest visibility)
3. Test each migrated component thoroughly
4. Update component library documentation
5. Create Storybook stories for new components (optional)

---

## Questions?

Refer to:
- `STYLING_AUDIT_REPORT.json` for detailed issue list
- `styles/design-tokens.ts` for available tokens
- Component source files for prop documentation

