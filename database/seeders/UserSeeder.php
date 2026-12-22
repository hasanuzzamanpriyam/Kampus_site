<?php

namespace Database\Seeders;

use App\Models\User;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Ensure roles and permissions exist
        $this->seedRolesAndPermissions();

        // Create Super Admin (id=1 gets implicit Super Admin via Gate::before)
        $superAdmin = User::firstOrCreate(
            ['email' => 'superadmin@rms-education.com'],
            [
                'name' => 'Super Admin',
                'email_verified_at' => now(),
                'password' => Hash::make('password123'),
                'password_set_at' => now(),
            ]
        );
        $superAdmin->assignRole('Super Admin');
        $this->command->info('Created Super Admin: superadmin@rms-education.com / password123');

        // Create Admin user
        $admin = User::firstOrCreate(
            ['email' => 'admin@rms-education.com'],
            [
                'name' => 'Admin User',
                'email_verified_at' => now(),
                'password' => Hash::make('password123'),
                'password_set_at' => now(),
            ]
        );
        $admin->assignRole('Admin');
        $this->command->info('Created Admin: admin@rms-education.com / password123');

        // Create Editor user
        $editor = User::firstOrCreate(
            ['email' => 'editor@rms-education.com'],
            [
                'name' => 'Content Editor',
                'email_verified_at' => now(),
                'password' => Hash::make('password123'),
                'password_set_at' => now(),
            ]
        );
        $editor->assignRole('Editor');
        $this->command->info('Created Editor: editor@rms-education.com / password123');

        // Create Partner user
        $partner = User::firstOrCreate(
            ['email' => 'partner@rms-education.com'],
            [
                'name' => 'Partner Agency',
                'email_verified_at' => now(),
                'password' => Hash::make('password123'),
                'password_set_at' => now(),
            ]
        );
        $partner->assignRole('Partner');
        $this->command->info('Created Partner: partner@rms-education.com / password123');

        // Create Student user
        $student = User::firstOrCreate(
            ['email' => 'student@rms-education.com'],
            [
                'name' => 'Test Student',
                'email_verified_at' => now(),
                'password' => Hash::make('password123'),
                'password_set_at' => now(),
            ]
        );
        $student->assignRole('Student');
        $this->command->info('Created Student: student@rms-education.com / password123');

        // Create additional test users
        $testUsers = [
            ['name' => 'John Admin', 'email' => 'john.admin@rms-education.com', 'role' => 'Admin'],
            ['name' => 'Jane Editor', 'email' => 'jane.editor@rms-education.com', 'role' => 'Editor'],
            ['name' => 'Global Partners Ltd', 'email' => 'contact@globalpartners.com', 'role' => 'Partner'],
            ['name' => 'Alice Student', 'email' => 'alice.student@rms-education.com', 'role' => 'Student'],
            ['name' => 'Bob Student', 'email' => 'bob.student@rms-education.com', 'role' => 'Student'],
        ];

        foreach ($testUsers as $userData) {
            $role = $userData['role'];
            unset($userData['role']);

            $user = User::firstOrCreate(
                ['email' => $userData['email']],
                array_merge($userData, [
                    'email_verified_at' => now(),
                    'password' => Hash::make('password123'),
                    'password_set_at' => now(),
                ])
            );
            $user->assignRole($role);
            $this->command->info("Created {$role}: {$userData['email']} / password123");
        }

        $this->command->info('UserSeeder completed successfully!');
    }

    /**
     * Seed roles and permissions (mirrors RoleController logic).
     */
    private function seedRolesAndPermissions(): void
    {
        $permissionsList = [
            'manage-settings' => 'Global Site Settings',
            'manage-pages' => 'Pages & SEO Management',
            'manage-countries' => 'Countries & Destinations',
            'manage-universities' => 'University Directory',
            'manage-courses' => 'Course Repository',
            'manage-blogs' => 'Blog Posts & News',
            'manage-partners' => 'Partner Applications',
            'manage-inquiries' => 'Inquiries & Messages',
            'manage-users' => 'User Management',
            'manage-roles' => 'Roles & Permissions',
        ];

        // Seed permissions
        foreach ($permissionsList as $name => $label) {
            Permission::firstOrCreate(['name' => $name, 'guard_name' => 'web']);
        }

        // Seed roles if empty
        if (Role::count() === 0) {
            $superAdmin = Role::create(['name' => 'Super Admin', 'guard_name' => 'web']);
            $superAdmin->syncPermissions(Permission::all());

            $admin = Role::create(['name' => 'Admin', 'guard_name' => 'web']);
            $admin->syncPermissions([
                'manage-settings', 'manage-pages', 'manage-countries',
                'manage-universities', 'manage-courses', 'manage-blogs',
                'manage-partners', 'manage-inquiries'
            ]);

            $editor = Role::create(['name' => 'Editor', 'guard_name' => 'web']);
            $editor->syncPermissions(['manage-pages', 'manage-blogs', 'manage-universities', 'manage-courses']);

            $partner = Role::create(['name' => 'Partner', 'guard_name' => 'web']);
            $partner->syncPermissions(['manage-universities', 'manage-courses']);

            Role::create(['name' => 'Student', 'guard_name' => 'web']);
        } else {
            // Ensure Partner role exists
            $partnerRole = Role::firstOrCreate(['name' => 'Partner', 'guard_name' => 'web']);
            if ($partnerRole->wasRecentlyCreated) {
                $partnerRole->syncPermissions(['manage-universities', 'manage-courses']);
            }

            // Ensure Student role exists
            Role::firstOrCreate(['name' => 'Student', 'guard_name' => 'web']);
        }
    }
}