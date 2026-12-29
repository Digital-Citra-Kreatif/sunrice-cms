<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}" dir="ltr">
<body style="font-family: sans-serif; color: #111;">
    <x-sunrice-admin::mail-brand />
    @isset($intro){{ $intro }}@endisset
    <p>{{ __("Someone sent the") }} <strong>{{ $form->title }}</strong> {{ __("form in") }} {{ $language }}@if ($page){{ __(", from") }} <a href="{{ $page }}">{{ $page }}</a>@endif:</p>
    <table cellpadding="6" style="border-collapse: collapse;">
        @foreach ($rows as $row)
            <tr>
                <th align="left" valign="top" style="border-bottom: 1px solid #ddd;">{{ $row['label'] }}</th>
                @if ($row['files'] !== [])
                <td style="border-bottom: 1px solid #ddd;">@foreach ($row['files'] as $one)<a href="{{ $one['url'] }}">{{ $one['name'] }}</a>@if ($one['size']) ({{ $one['size'] }})@endif @if (! $loop->last)<br>@endif @endforeach</td>
                @else
                <td dir="auto" style="border-bottom: 1px solid #ddd; white-space: pre-wrap;">@if ($row['file'])<a href="{{ $row['file'] }}">{{ $row['value'] }}</a>@else{{ $row['value'] }}@endif</td>
                @endif
            </tr>
        @endforeach
    </table>
    <p><a href="{{ $admin }}">{{ __("See the :form submissions", ['form' => $form->title]) }}</a> {{ __("(files download there, once you're signed in).") }}</p>
</body>
</html>
