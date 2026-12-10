<?php

declare(strict_types=1);

namespace Sunrice\Cms\Ai;

use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Sunrice\Cms\Models\Form;
use Sunrice\Cms\Support\Access;

#[Description('Refused: AI agents never delete permanently, and deleting form submissions (with the files sent with them) can\'t be undone. Tell the user a person can delete them in the admin (Forms → the form → Submissions), e.g. spam or someone asking for their data to be removed.')]
final class DeleteSubmissions extends CmsTool
{
    protected string $name = 'cms_delete_submissions';

    public function handle(Request $request): Response
    {
        /** @var array{form: string, ids: list<int>} $args */
        $args = $request->validate([
            'form' => ['required', 'string'],
            'ids' => ['required', 'array', 'min:1', 'max:500'],
            'ids.*' => ['integer'],
        ]);
        $form = Form::query()->where('handle', $args['form'])->first();
        if ($form === null || ! Access::submissions($this->user(), 'view', $form)) {
            return Response::error('No such form. cms_list_submissions lists them.');
        }
        if (! Access::submissions($this->user(), 'delete', $form)) {
            return $this->denied('delete submissions of '.$form->title);
        }

        return $this->neverDelete('Submissions have no trash: a person can delete them in the admin (Forms → '.$form->title.' → Submissions).');
    }

    public function schema(JsonSchema $schema): array
    {
        return [
            'form' => $schema->string()->required(),
            'ids' => $schema->array()->items($schema->integer())->required(),
        ];
    }
}
